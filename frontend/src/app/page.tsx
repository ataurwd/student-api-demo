"use client";

import { useEffect, useState, type FormEvent } from "react";

interface Student {
  id: number;
  name: string;
  email: string;
}

const API_URL = "http://localhost:3000/students";

export default function HomePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // 1. GET — backend theke sob student niye asha
  function loadStudents() {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setStudents(data);
      });
  }

  // Page load hole ekbar student list load hobe
  useEffect(() => {
    loadStudents();
  }, []);

  // 2. POST — notun student backend e pathano
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        setEmail("");
        loadStudents(); // Notun student add hoyar por list refresh hobe
      });
  }

  return (
    <main className="container">
      <header>
        <h1>Student Form (Next.js)</h1>
        <p>Simple GET &amp; POST example with fetch()</p>
      </header>

      {/* Form — POST */}
      <section className="card">
        <h2>Add Student (POST)</h2>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary">
            Add Student
          </button>
        </form>
      </section>

      {/* List — GET */}
      <section className="card">
        <h2>
          <span>Students List (GET)</span>
          <button type="button" className="btn-secondary" onClick={loadStudents}>
            Refresh
          </button>
        </h2>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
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
      </section>
    </main>
  );
}
