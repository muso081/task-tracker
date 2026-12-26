const express = require("express");
const cors = require("cors");
const app = express();

// In production CLIENT_URL is the address of the React site, so only that site
// can call the API from a browser. On my computer it is not set and any site can.
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

// The data lives in memory, so it resets when the server restarts
let tasks = [
  { id: 1, title: "Finish the Courses REST API", course: "Web Programming", due: "2026-12-28", done: true },
  { id: 2, title: "Prepare the capstone demo", course: "Web Programming", due: "2026-12-30", done: false },
  { id: 3, title: "Review integrals", course: "Calculus", due: "2027-01-04", done: false }
];
let nextId = 4;

const findTask = (id) => tasks.find((t) => t.id === Number(id));

const isText = (value) => typeof value === "string" && value.trim() !== "";

// A real date written as YYYY-MM-DD ("2026-02-31" is refused)
function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value);
  return !isNaN(date) && date.toISOString().startsWith(value);
}

// Returns one message for each wrong field, or an empty object
function validate({ title, course, due }) {
  const errors = {};
  if (!isText(title)) errors.title = "Title is required";
  if (!isText(course)) errors.course = "Course is required";
  if (!isDate(due)) errors.due = "A valid date is required";
  return errors;
}

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// GET /api/tasks   or   GET /api/tasks?course=Calculus
app.get("/api/tasks", (req, res) => {
  const { course } = req.query;
  const list = course ? tasks.filter((t) => t.course === course) : [...tasks];
  res.json(list.sort((a, b) => a.due.localeCompare(b.due)));   // earliest first
});

app.post("/api/tasks", (req, res) => {
  const body = req.body || {};
  const errors = validate(body);
  if (Object.keys(errors).length > 0) return res.status(400).json({ errors });

  const task = { id: nextId++, title: body.title.trim(), course: body.course.trim(), due: body.due, done: false };
  tasks.push(task);
  res.status(201).json(task);
});

// The only thing that changes on a task is whether it is done
app.patch("/api/tasks/:id", (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  const { done } = req.body || {};
  if (typeof done !== "boolean") return res.status(400).json({ error: "done must be true or false" });

  task.done = done;
  res.json(task);
});

app.delete("/api/tasks/:id", (req, res) => {
  const task = findTask(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  tasks = tasks.filter((t) => t !== task);
  res.status(204).send();
});

app.use((req, res) => res.status(404).json({ error: "Route not found" }));

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.status ? err.message : "Server error" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Study Planner API on port ${PORT}`));
