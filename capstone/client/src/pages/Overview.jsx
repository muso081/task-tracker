import { Link } from "react-router-dom";
import { formatDate, isLate } from "../dates.js";

export default function Overview({ tasks }) {
  const open = tasks.filter((t) => !t.done);
  const next = open[0];                              // the API sends the earliest first
  const courses = [...new Set(tasks.map((t) => t.course))];

  return (
    <>
      <h1>{open.length === 0 ? "Nothing left to do" : `${open.length} ${open.length === 1 ? "task" : "tasks"} to do`}</h1>

      {next ? (
        <section className="next">
          <p>{isLate(next) ? "Overdue" : "Due next"}: {formatDate(next.due)}</p>
          <h2>{next.title}</h2>
          <p>{next.course}</p>
        </section>
      ) : (
        <p><Link to="/add">Add a task</Link> to plan your week.</p>
      )}

      {courses.length > 0 && <h2>Courses</h2>}
      <ul className="courses">
        {courses.map((course) => {
          const all = tasks.filter((t) => t.course === course);
          const done = all.filter((t) => t.done).length;
          return (
            <li key={course}>
              <span>{course}</span>
              <span>{done} of {all.length} done</span>
              <progress value={done} max={all.length} aria-label={`${course} progress`} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
