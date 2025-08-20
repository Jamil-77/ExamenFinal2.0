import { useEffect, useState } from "react";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [editando, setEditando] = useState(null);
  const [nuevoNombre, setNuevoNombre] = useState("");

  // Traer usuarios del backend
  const fetchUsuarios = () => {
    fetch("http://localhost:5001/api/usuarios")
      .then(res => res.json())
      .then(data => setUsuarios(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Agregar usuario
  const agregarUsuario = (e) => {
    e.preventDefault();
    fetch("http://localhost:5001/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre })
    }).then(() => {
      setNombre("");
      fetchUsuarios();
    });
  };

  // Eliminar usuario
  const eliminarUsuario = (id) => {
    fetch(`http://localhost:5001/api/usuarios/${id}`, {
      method: "DELETE"
    }).then(() => fetchUsuarios());
  };

  // Actualizar usuario
  const actualizarUsuario = (id) => {
    fetch(`http://localhost:5001/api/usuarios/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: nuevoNombre })
    }).then(() => {
      setEditando(null);
      setNuevoNombre("");
      fetchUsuarios();
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>CRUD Usuarios</h1>

      {/* Formulario agregar */}
      <form onSubmit={agregarUsuario} style={{ marginBottom: "20px" }}>
        <input 
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
        />
        <button type="submit">Agregar</button>
      </form>

      {/* Listado */}
      <ul>
        {usuarios.map((u) => (
          <li key={u.id} style={{ marginBottom: "10px" }}>
            {editando === u.id ? (
              <>
                <input 
                  type="text" 
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                />
                <button onClick={() => actualizarUsuario(u.id)}>Guardar</button>
                <button onClick={() => setEditando(null)}>Cancelar</button>
              </>
            ) : (
              <>
                {u.nombre}{" "}
                <button onClick={() => eliminarUsuario(u.id)}>Eliminar</button>
                <button onClick={() => { setEditando(u.id); setNuevoNombre(u.nombre); }}>
                  Editar
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
