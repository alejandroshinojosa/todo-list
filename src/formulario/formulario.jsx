import { useState } from 'react'

export default function TodoForm({ onAddTodo }) {
  // 1. Estado local para guardar el texto que escribe el usuario
  const [text, setText] = useState("");

  // 2. Función que se ejecuta al enviar el formulario (clic o tecla Enter)
  const handleSubmit = (event) => {
    event.preventDefault(); // Evita que la página se recargue

    // Evita añadir tareas vacías o solo con espacios en blanco
    if (!text.trim()) return;

    // Envía el texto hacia el componente padre (App)
    onAddTodo(text.trim());

    // Limpia el input después de añadir la tarea
    setText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit">Añadir</button>
    </form>
  );
}