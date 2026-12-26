import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTask } from "../api.js";
import { today } from "../dates.js";

export default function AddTask({ tasks, setTasks }) {
  const [form, setForm] = useState({ title: "", course: "", due: today() });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const courses = [...new Set(tasks.map((t) => t.course))];
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const task = await createTask(form);
      setTasks([...tasks, task].sort((a, b) => a.due.localeCompare(b.due)));
      navigate("/tasks");
    } catch (error) {
      setErrors(error.fields || {});    // the server checks the form
      setMessage(error.message);
      setSaving(false);
    }
  }

  // One label, input and error message
  const field = (name, label, props) => (
    <>
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} value={form[name]} onChange={change}
        aria-invalid={Boolean(errors[name])} aria-describedby={`${name}-error`} {...props} />
      <p className="error" id={`${name}-error`}>{errors[name]}</p>
    </>
  );

  return (
    <>
      <h1>Add a task</h1>
      <form onSubmit={submit} noValidate>
        {field("title", "What do you need to do?", { autoComplete: "off" })}
        {field("course", "Course", { list: "courses", autoComplete: "off" })}
        <datalist id="courses">{courses.map((c) => <option key={c} value={c} />)}</datalist>
        {field("due", "Due date", { type: "date" })}
        <button disabled={saving}>{saving ? "Saving…" : "Add task"}</button>
        {message && <p className="error" role="alert">{message}</p>}
      </form>
    </>
  );
}
