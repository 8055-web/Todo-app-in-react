import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAdd = () => {
    if (!task.trim()) return;

    if (editId) {
      setList(
        list.map((item) =>
          item.id === editId ? { ...item, name: task } : item
        )
      );
      setEditId(null);
    } else {
      setList([...list, { id: Date.now(), name: task }]);
    }

    setTask("");
  };

  const handleDelete = (id) => {
    setList(list.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setTask(item.name);
    setEditId(item.id);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex justify-center items-center p-6">
      <div className="bg-[#2b2b2b] w-full max-w-md p-6 rounded-lg shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-5 text-yellow-500 tracking-wide">
          TODO List
        </h1>

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
          className="w-full px-4 py-2 rounded-md outline-none mb-4 text-white"
        />

        <button
          onClick={handleAdd}
          className="bg-yellow-600 text-white px-6 py-2 rounded-md mb-6 hover:bg-yellow-700 transition"
        >
          {editId ? "Update" : "Add"}
        </button>

        <div className="space-y-4">
          {list.map((item) => (
            <div
              key={item.id}
              className="flex justify-center items-center gap-4 text-white"
            >
              <span className="text-lg">{item.name}</span>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 px-4 py-1 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>

              <button
                onClick={() => handleEdit(item)}
                className="bg-orange-500 px-4 py-1 text-white rounded hover:bg-orange-600"
              >
                Edit
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
