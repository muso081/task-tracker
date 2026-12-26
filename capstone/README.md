# Study Planner

A small full-stack app that shows what is due in each of my courses. Capstone project for Web Programming (K0126) at Gachon University.

**Live app:** https://muso-study-planner.vercel.app  
**API:** https://muso-study-planner-api.onrender.com/api/tasks

The free API server sleeps when nobody uses it, so the first load can take up to a minute.

- **Frontend:** React, React Router, Vite
- **Backend:** Node.js, Express 5

| Overview | Tasks | Add a task |
|---|---|---|
| ![Overview page](screenshots/overview-phone.png) | ![Task list](screenshots/tasks-phone.png) | ![Form with error messages](screenshots/add-task-phone.png) |

![Overview page on a computer](screenshots/overview-desktop.png)

## Pages

| Address | What it shows |
|---|---|
| `/` | The next task and the progress of every course |
| `/tasks` | All tasks: filter by course, mark as done, delete |
| `/add` | A form for a new task |

## API

| Method | Path | What it does | Status |
|---|---|---|---|
| GET | `/api/health` | Says the server is running | 200 |
| GET | `/api/tasks` | All tasks, earliest first. Filter with `?course=Calculus` | 200 |
| POST | `/api/tasks` | Creates a task from `title`, `course` and `due` | 201, 400 |
| PATCH | `/api/tasks/:id` | Changes `done` to true or false | 200, 400, 404 |
| DELETE | `/api/tasks/:id` | Deletes a task | 204, 404 |

## Run it on your computer

You need Node.js 22.12 or newer. Use two terminals, both starting in the `capstone` folder.

```bash
# terminal 1: the API on http://localhost:3000
cd server
npm install
npm run dev
```

```bash
# terminal 2: the React app on http://localhost:5173
cd client
npm install
npm run dev
```

## How it works

1. `App.jsx` loads the tasks from the API once and keeps them in state. The pages get them as props.
2. Every request goes through `client/src/api.js`.
3. When a task is added, changed or deleted, the app calls the API first and updates the state only after the server says it worked.
4. The server checks the form. If something is wrong it answers 400 with one message per field, and the form shows them.

## Deploy

**API on Render:** choose New > Blueprint and pick this repository. Render reads `render.yaml`. Leave `CLIENT_URL` empty for now.

**React app on Vercel:** import this repository, set Root Directory to `capstone/client`, and add the environment variable `VITE_API_URL` with the Render address, without a slash at the end.

Then set `CLIENT_URL` on Render to the Vercel address, also without a slash at the end, so only that site can call the API from a browser.

## Limits

- Tasks are kept in memory, so they reset when the server restarts.
- There are no accounts: everyone who opens the app sees the same tasks.
