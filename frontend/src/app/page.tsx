"use client";

import { useEffect, useState, type FormEvent } from "react";

interface Student {
  id: number;
  name: string;
  email: string;
}

interface ApiLog {
  method: "GET" | "POST";
  url: string;
  status: string;
  response: unknown;
}

const API_URL = "http://localhost:3000/students";

export default function HomePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [lastApi, setLastApi] = useState<ApiLog | null>(null);

  // GET — Read all students from backend
  async function loadStudents() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setLastApi({
        method: "GET",
        url: API_URL,
        status: `${res.status} ${res.statusText}`,
        response: data,
      });

      if (res.ok && Array.isArray(data)) {
        setStudents(data);
      } else {
        setMessage({ text: data?.message || "Failed to load students.", type: "error" });
      }
    } catch {
      setMessage({ text: "Cannot connect to backend at http://localhost:3000.", type: "error" });
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  // POST — Create a new student
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setMessage(null);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim() }),
      });

      const data = await res.json();
      setLastApi({
        method: "POST",
        url: API_URL,
        status: `${res.status} ${res.statusText}`,
        response: data,
      });

      if (res.ok) {
        setName("");
        setEmail("");
        setMessage({ text: `Student "${data.name}" added (ID ${data.id}).`, type: "success" });
        await loadStudents();
      } else {
        setMessage({ text: data?.message || "Could not add student.", type: "error" });
      }
    } catch {
      setMessage({ text: "Cannot connect to backend at http://localhost:3000.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container">
      <header>
        <h1>Student Form (Next.js)</h1>
        <p>
          Connected to Express API: <code>{API_URL}</code>
        </p>
      </header>

      {/* Simple Form — POST */}
      <section className="card" aria-labelledby="form-heading">
        <h2 id="form-heading">Add Student (POST)</h2>

        <form onSubmit={handleSubmit} action={API_URL} method="POST" aria-labelledby="form-heading">
          <div className="field">
            <label htmlFor="name">
              Name <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="email">
              Email <span className="required" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Sending..." : "Add Student"}
          </button>

          {message && (
            <div className={`status ${message.type}`} role="status" aria-live="polite">
              {message.text}
            </div>
          )}
        </form>
      </section>

      {/* Students List — GET */}
      <section className="card" aria-labelledby="list-heading">
        <h2 id="list-heading">
          <span>Students List (GET)</span>
          <button type="button" className="btn-secondary" onClick={loadStudents}>
            Refresh
          </button>
        </h2>

        {students.length === 0 ? (
          <p className="empty">No students found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      {/* Last API Call Inspector */}
      <section className="card" aria-labelledby="api-heading">
        <h2 id="api-heading">Last API Response</h2>
        <div className="api-meta">
          <span className={`badge ${lastApi?.method ?? ""}`}>
            {lastApi?.method ?? "READY"}
          </span>
          <span>{lastApi?.url ?? "Waiting for request..."}</span>
          <span className="status-pill">{lastApi?.status ?? "—"}</span>
        </div>
        <pre>{lastApi ? JSON.stringify(lastApi.response, null, 2) : "—"}</pre>
      </section>
    </main>
  );
}
