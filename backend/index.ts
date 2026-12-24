import express, { type Request, type Response } from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

interface Student {
  id: number;
  name: string;
  email: string;
}

const students: Student[] = [
  { id: 1, name: "Rahim Uddin", email: "rahim@example.com" },
  { id: 2, name: "Karima Akter", email: "karima@example.com" },
];

// GET — Read all students
app.get("/students", (_req: Request, res: Response) => {
  res.json(students);
});

// POST — Create a new student
app.post("/students", (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    res.status(400).json({ message: "Name and email are required." });
    return;
  }

  const newStudent: Student = {
    id: students.length + 1,
    name: String(name).trim(),
    email: String(email).trim(),
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
