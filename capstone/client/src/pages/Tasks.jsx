import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteTask, setDone } from "../api.js";
import { formatDate, isLate } from "../dates.js";

export default function Tasks({ tasks, setTasks }) {
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");

  const courses = [...new Set(tasks.map((t) => t.course))];
  // If the last task of the chosen course was deleted, show every course again
  const chosen = courses.includes(course) ? course : "";
  const shown = tasks.filter((t) => !chosen || t.course === chosen);

  async function toggle(task) {
    setError("");
    try {
      const updated = await setDone(task.id, !task.done);
      setTasks((list) => list.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(task) {
    setError("");
    try {
      await deleteTask(task.id);
      setTasks((list) => list.filter((t) => t.id !== task.id));
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <>
      <h1>Tasks</h1>
      {error && <p className="error" role="alert">{error}</p>}

      {tasks.length === 0 ? (
        <p>No tasks yet. <Link to="/add">Add the first one</Link>.</p>
      ) : (
        <>
          <label htmlFor="course">Course</label>
          <select id="course" value={chosen} onChange={(e) => setCourse(e.target.value)}>
            <option value="">All courses</option>
            {courses.map((c) => <option key={c}>{c}</option>)}
          </select>

          <ul className="tasks">
            {shown.map((task) => (
              <li key={task.id} className={task.done ? "done" : ""}>
                <label>
                  <input type="checkbox" checked={task.done} onChange={() => toggle(task)} />
                  <span>
                    <b>{task.title}</b>
                    <small className={isLate(task) ? "error" : ""}>
                      {task.course}, {isLate(task) ? "was due" : "due"} {formatDate(task.due)}
                    </small>
                  </span>
                </label>
                <button className="plain" onClick={() => remove(task)} aria-label={`Delete ${task.title}`}>Delete</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
