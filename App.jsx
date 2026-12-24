import { useEffect, useState } from "react";
import React from "react";
const starterTasks = [
  { id: 1, title: "Learn React useState", category: "Study", done: false },
  { id: 2, title: "Build a mini project", category: "Project", done: true },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("task-planner-tasks");
    return saved ? JSON.parse(saved) : starterTasks;
  });
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Study");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("task-planner-tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setTasks([{ id: Date.now(), title: title.trim(), category, done: false }, ...tasks]);
    setTitle("");
  }

  function toggleTask(id) {
    setTasks(tasks.map(task => task.id === id ? { ...task, done: !task.done } : task));
  }

  function deleteTask(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }

  const visibleTasks = tasks.filter(task => {
    if (filter === "Completed") return task.done;
    if (filter === "Pending") return !task.done;
    return true;
  });
  const completed = tasks.filter(task => task.done).length;

  return (
    <main className="app">
      <header className="hero">
        <div className="eyebrow">YOUR DAILY PRODUCTIVITY</div>
        <h1>Task Planner <span>✦</span></h1>
        <p>Small steps every day lead to big results.</p>
      </header>

      <section className="stats">
        <div className="stat"><strong>{tasks.length}</strong><span>Total tasks</span></div>
        <div className="stat"><strong>{completed}</strong><span>Completed</span></div>
        <div className="stat"><strong>{tasks.length - completed}</strong><span>Pending</span></div>
      </section>

      <section className="panel">
        <h2>Add a new task</h2>
        <form onSubmit={addTask} className="task-form">
          <input value={title} onChange={e => setTitle(e.target.value)}
            placeholder="What do you need to do?" aria-label="Task title" />
          <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Category">
            <option>Study</option><option>Project</option><option>Personal</option>
          </select>
          <button type="submit">＋ Add Task</button>
        </form>
      </section>

      <section className="list-panel">
        <div className="list-heading">
          <h2>My tasks</h2>
          <div className="filters">
            {["All", "Pending", "Completed"].map(item =>
              <button key={item} className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}>{item}</button>
            )}
          </div>
        </div>

        {visibleTasks.length === 0 ? (
          <div className="empty">No tasks here. Add a task to get started! 🌱</div>
        ) : (
          <div className="tasks">
            {visibleTasks.map(task => (
              <article className={`task ${task.done ? "is-done" : ""}`} key={task.id}>
                <button className="check" onClick={() => toggleTask(task.id)}
                  aria-label={task.done ? "Mark pending" : "Mark completed"}>
                  {task.done ? "✓" : ""}
                </button>
                <div className="task-info">
                  <span className="task-title">{task.title}</span>
                  <span className="tag">{task.category}</span>
                </div>
                <button className="delete" onClick={() => deleteTask(task.id)} aria-label="Delete task">×</button>
              </article>
            ))}
          </div>
        )}
      </section>
      <footer>Made with React • Your tasks are saved in this browser</footer>
    </main>
  );
}