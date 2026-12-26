import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { getTasks } from "./api.js";
import Overview from "./pages/Overview.jsx";
import Tasks from "./pages/Tasks.jsx";
import AddTask from "./pages/AddTask.jsx";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [status, setStatus] = useState("loading");   // loading, ready or error

  function load() {
    setStatus("loading");
    getTasks()
      .then((list) => { setTasks(list); setStatus("ready"); })
      .catch(() => setStatus("error"));
  }
  useEffect(load, []);

  return (
    <>
      <header>
        <Link to="/" className="logo">Study Planner</Link>
        <nav>
          <NavLink to="/" end>Overview</NavLink>
          <NavLink to="/tasks">Tasks</NavLink>
          <NavLink to="/add">Add task</NavLink>
        </nav>
      </header>

      <main>
        {status === "loading" && <p>Loading tasks. The free server can need up to a minute to wake up.</p>}
        {status === "error" && (
          <div role="alert">
            <p>Can't reach the server.</p>
            <button onClick={load}>Try again</button>
          </div>
        )}
        {status === "ready" && (
          <Routes>
            <Route path="/" element={<Overview tasks={tasks} />} />
            <Route path="/tasks" element={<Tasks tasks={tasks} setTasks={setTasks} />} />
            <Route path="/add" element={<AddTask tasks={tasks} setTasks={setTasks} />} />
            <Route path="*" element={<><h1>Page not found</h1><Link to="/">Go to the overview</Link></>} />
          </Routes>
        )}
      </main>
    </>
  );
}
