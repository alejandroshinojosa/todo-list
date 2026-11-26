import TodoItem from "../item/todo_item.jsx";

export default function TodoList({ todos, onDeleteTodo }) {
  if (todos.length === 0) {
    return <p className="todo-empty">No hay tareas todavía. ¡Añade la primera!</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}