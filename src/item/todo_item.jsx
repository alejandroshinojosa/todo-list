export default function TodoItem({ todo, onDeleteTodo }) {
  return (
    <li className="todo-card">
      <span className="todo-text">{todo.text}</span>
      <button
        type="button"
        className="btn-delete"
        onClick={() => onDeleteTodo(todo.id)}
      >
        BORRAR
      </button>
    </li>
  );
}