import { useState } from "react";

const ListaTareas = () => { //componente
  const [tarea, setTarea] = useState(""); // Para el texto del input
  const [tareas, setTareas] = useState([]); // El arreglo con todas las tareas

  const ingresaTarea = (e) => { //funcion
    e.preventDefault();
    if (tarea.trim() !== "") {
      setTareas([...tareas, tarea]); // Agregamos la nueva tarea al arreglo
      setTarea(""); // Limpiamos el input
    }
  };

  return (
    <div className="container mt-5 border p-4 text-center" style={{ maxWidth: "400px" }}>
      <h1>Bienvenido</h1>
      <p>Ingresa tus tareas</p>
      
      <form onSubmit={ingresaTarea}>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Ingresa tu Tarea y presiona enter"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
        />
      </form>

      <ul className="list-group">
        {tareas.map((t, index) => (
          <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
            {t}
            <button className="btn btn-sm btn-outline-danger"> Borrar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaTareas;
