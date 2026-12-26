const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());

let tasks = [
  { id: 1, title: "Complete REST API task", completed: false },
  { id: 2, title: "Test endpoints in Postman", completed: true }
];
let nextId = 3;

app.get("/", (req, res) => res.status(200).json({
  message: "Task Manager REST API is running",
  endpoints: ["GET /api/tasks", "GET /api/tasks/:id", "POST /api/tasks", "PUT /api/tasks/:id", "DELETE /api/tasks/:id"]
}));

app.get("/api/tasks", (req, res) =>
  res.status(200).json({ success: true, count: tasks.length, data: tasks }));

app.get("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ success: false, message: "Task ID must be a positive integer." });
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ success: false, message: `Task ${id} not found.` });
  res.status(200).json({ success: true, data: task });
});

app.post("/api/tasks", (req, res) => {
  const { title, completed = false } = req.body || {};
  if (typeof title !== "string" || !title.trim())
    return res.status(400).json({ success: false, message: "A non-empty title is required." });
  if (typeof completed !== "boolean")
    return res.status(400).json({ success: false, message: "completed must be true or false." });
  const task = { id: nextId++, title: title.trim(), completed };
  tasks.push(task);
  res.status(201).json({ success: true, message: "Task created.", data: task });
});

app.put("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ success: false, message: "Task ID must be a positive integer." });
  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ success: false, message: `Task ${id} not found.` });
  const { title, completed } = req.body || {};
  if (title === undefined && completed === undefined)
    return res.status(400).json({ success: false, message: "Provide title or completed to update." });
  if (title !== undefined && (typeof title !== "string" || !title.trim()))
    return res.status(400).json({ success: false, message: "title must be a non-empty string." });
  if (completed !== undefined && typeof completed !== "boolean")
    return res.status(400).json({ success: false, message: "completed must be true or false." });
  if (title !== undefined) task.title = title.trim();
  if (completed !== undefined) task.completed = completed;
  res.status(200).json({ success: true, message: "Task updated.", data: task });
});

app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0)
    return res.status(400).json({ success: false, message: "Task ID must be a positive integer." });
  const index = tasks.findIndex(t => t.id === id);
  if (index === -1) return res.status(404).json({ success: false, message: `Task ${id} not found.` });
  const [deleted] = tasks.splice(index, 1);
  res.status(200).json({ success: true, message: "Task deleted.", data: deleted });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err)
    return res.status(400).json({ success: false, message: "Invalid JSON body." });
  next(err);
});
app.use((req, res) => res.status(404).json({ success: false, message: "Route not found." }));

app.listen(PORT, () => console.log(`Task Manager API running at http://localhost:${PORT}`));
