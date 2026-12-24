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


   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("userName") as string;
    const email = formData.get("userEmail") as string;

      console.log("Name:", name);
      console.log("Email:", email);  

      // now post the data useing fetch
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json();
      console.log(data);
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
              name="userName"
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              required
              name="userEmail"      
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
