import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/api/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title) return;
    await axios.post("http://localhost:5000/api/todos", { title });
    setTitle("");
    fetchTodos();
  };

  const toggleTodo = async (todo) => {
    await axios.put(
      `http://localhost:5000/api/todos/${todo._id}`,
      { completed: !todo.completed }
    );
    fetchTodos();
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo App</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo) => (
          <li
            key={todo._id}
            onClick={() => toggleTodo(todo)}
            style={{
              cursor: "pointer",
              textDecoration: todo.completed ? "line-through" : "none"
            }}
          >
            {todo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
