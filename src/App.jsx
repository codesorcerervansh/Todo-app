import Navbar from "./Component/Navbar";
import { useState } from "react";

export default function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (!todo.trim()) return;
    setTodos([...todos, todo]);
    setTodo("");
  };

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    const edited = prompt("Edit todo", todos[index]);
    if (edited && edited.trim()) {
      const updated = [...todos];
      updated[index] = edited;
      setTodos(updated);
    }
  };

  const handleChange = (e) => setTodo(e.target.value);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-tr from-blue-900 via-blue-800 to-indigo-900 flex flex-col items-center py-16">
        <div className="w-full max-w-4xl rounded-3xl bg-gray-900/90 backdrop-blur-md p-10 shadow-2xl border border-blue-700">
          <h1 className="mb-12 text-center text-4xl font-extrabold tracking-tight text-cyan-400">
            My Todo App
          </h1>

          <div className="mb-12 flex gap-4">
            <input
              value={todo}
              onChange={handleChange}
              placeholder="Add a new task..."
              className="flex-1 rounded-2xl border border-gray-700 bg-gray-800 px-6 py-3 text-gray-200 shadow-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
            />
            <button
              onClick={handleAdd}
              className="rounded-2xl bg-cyan-500 px-7 py-3 font-semibold text-gray-900 shadow-md transition hover:bg-cyan-600 active:scale-95"
            >
              Add
            </button>
          </div>

          <div className="space-y-4">
            {todos.length === 0 && (
              <p className="text-center text-gray-400 text-sm">
                No todos yet. Start adding tasks!
              </p>
            )}

            {todos.map((item, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-2xl border border-gray-700 bg-gray-800 px-6 py-4 shadow-md transition hover:shadow-lg hover:border-cyan-500"
              >
                <span className="text-gray-200 text-lg font-medium group-hover:text-cyan-400 transition">
                  {item}
                </span>

                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition">
                  <button
                    onClick={() => handleEdit(index)}
                    className="rounded-lg bg-gray-700 px-4 py-1.5 text-sm font-medium text-gray-200 hover:bg-gray-600 transition"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="rounded-lg bg-red-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-red-700 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
