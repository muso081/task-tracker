// Every call to the Express API goes through this file
const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

async function request(path, method = "GET", body) {
  let response;
  try {
    response = await fetch(API + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new Error("Can't reach the server. Try again in a moment.");
  }

  if (response.status === 204) return null;   // DELETE sends no body
  const data = await response.json();

  if (!response.ok) {
    const error = new Error(data.error || "Please check the form");
    error.fields = data.errors || {};         // messages for single form fields
    throw error;
  }
  return data;
}

export const getTasks = () => request("/api/tasks");
export const createTask = (task) => request("/api/tasks", "POST", task);
export const setDone = (id, done) => request(`/api/tasks/${id}`, "PATCH", { done });
export const deleteTask = (id) => request(`/api/tasks/${id}`, "DELETE");
