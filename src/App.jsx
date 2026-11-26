import { useState } from "react";
import TodoForm from "./formulario/formulario.jsx";
import TodoList from "./lista/todo_list.jsx";
import "./formulario/formulario.css";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [lastDeleted, setLastDeleted] = useState(null);

  const handleAddTodo = (newText) => {
    const newTodo = {
      id: Date.now(),
      text: newText,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const handleDeleteTodo = (id) => {
    const todoToDelete = todos.find((todo) => todo.id === id);
    if (!todoToDelete) return;

    setLastDeleted({ type: "single", item: todoToDelete });
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const handleClearTodos = () => {
    if (todos.length === 0) return;

    setLastDeleted({ type: "all", items: todos });
    setTodos([]);
  };

  const handleResetTodos = () => {
    if (!lastDeleted) return;

    if (lastDeleted.type === "single") {
      setTodos((prevTodos) => [...prevTodos, lastDeleted.item]);
    } else if (lastDeleted.type === "all") {
      setTodos(lastDeleted.items);
    }

    setLastDeleted(null);
  };

  return (
    <div className="app-container">
      <h1>TODO List</h1>
      <TodoForm onAddTodo={handleAddTodo} />

      <div className="todo-actions">
        <button
          type="button"
          onClick={handleClearTodos}
          disabled={todos.length === 0}
        >
          CLEAR
        </button>
        <button
          type="button"
          onClick={handleResetTodos}
          disabled={!lastDeleted}
        >
          RESET
        </button>
      </div>

      <TodoList todos={todos} onDeleteTodo={handleDeleteTodo} />
    </div>
  );
}