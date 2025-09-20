"use client";
import { useState } from "react";

export default function Home() {
  // To-Do state
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<{ text: string; done: boolean }[]>([]);

  // Counter state
  const [count, setCount] = useState(0);

  // Contact form state
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  // To-Do functions
  const addTask = () => {
    if (!task.trim()) return;
    setTasks([{ text: task, done: false }, ...tasks]);
    setTask("");
  };
  const toggleTask = (i: number) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };
  const deleteTask = (i: number) => setTasks(tasks.filter((_, idx) => idx !== i));

  // Contact form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thanks ${name}! Your message: ${message}`);
    setName("");
    setMessage("");
  };

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center p-6 space-y-10">
      {/* To-Do List */}
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center mb-4">📌 میری ٹو-ڈو لسٹ</h1>
        <div className="flex gap-2 mb-4">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            type="text"
            placeholder="نیا کام لکھیں..."
            className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTask}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            شامل کریں
          </button>
        </div>
        {tasks.length === 0 ? (
          <p className="text-gray-400 text-center">کوئی کام موجود نہیں</p>
        ) : (
          <ul className="space-y-2">
            {tasks.map((t, i) => (
              <li
                key={i}
                className="flex justify-between items-center bg-gray-50 border rounded-lg px-3 py-2"
              >
                <span className={t.done ? "line-through text-gray-500" : ""}>
                  {t.text}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleTask(i)}
                    className="px-2 py-1 text-sm rounded-lg bg-green-500 text-white hover:bg-green-600"
                  >
                    {t.done ? "Undo" : "Done"}
                  </button>
                  <button
                    onClick={() => deleteTask(i)}
                    className="px-2 py-1 text-sm rounded-lg bg-red-500 text-white hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Counter */}
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 text-center">
        <h2 className="text-xl font-bold mb-4">🔢 Simple Counter</h2>
        <p className="text-3xl font-semibold mb-4">{count}</p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCount(count - 1)}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            −
          </button>
          <button
            onClick={() => setCount(count + 1)}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            +
          </button>
        </div>
      </section>

      {/* Contact Form */}
      <section className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">📬 Contact Form</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="آپ کا نام"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <textarea
            placeholder="آپ کا پیغام"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            بھیجیں
          </button>
        </form>
      </section>
    </main>
  );
}
