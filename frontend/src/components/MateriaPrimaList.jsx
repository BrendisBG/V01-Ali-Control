import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function MateriaPrimaList() {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchMaterias();
  }, []);

  const fetchMaterias = () => {
    fetch("http://localhost:5001/api/materias")
      .then(res => res.json())
      .then(data => {
        setMaterias(data);
        setLoading(false);
      });
  };

  const handleEdit = (materia) => {
    setSelected({ ...materia }); 
    setShowEdit(true);
  };

  const handleDelete = (materia) => {
    setSelected(materia);
    setShowDelete(true);
  };

  const confirmDelete = async () => {
    await fetch(`http://localhost:5001/api/materias/${selected._id}`, {
      method: "DELETE"
    });
    setShowDelete(false);
    setSelected(null);
    fetchMaterias();
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5001/api/materias/${selected._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    setShowEdit(false);
    setSelected(null);
    fetchMaterias();
  };

  return (
    <div className="register-card" style={{ maxWidth: 700, margin: "2rem auto" }}>
      <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Inventario Materias Primas</h2>
      {loading ? <p>Cargando...</p> : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#e7cba9" }}>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Cantidad</th>
              <th>Unidad</th>
              <th>Stock Mínimo</th>
              <th>Proveedor</th>
              <th>Precio Unitario</th>
              <th style={{ textAlign: "center" }}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {materias.map(m => (
              <tr key={m._id}>
                <td>{m.nombre}</td>
                <td>{m.categoria}</td>
                <td>{m.cantidad}</td>
                <td>{m.unidad}</td>
                <td>{m.stockMinimo}</td>
                <td>{m.proveedor}</td>
                <td>{m.precioUnitario}</td>
                <td style={{ textAlign: "center", verticalAlign: "middle" }}>
                  <div style={{ display: "flex", justifyContent: "center", gap: "10px" }}>
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#b86b36",
                        fontSize: "1.2em",
                        display: "flex",
                        alignItems: "center"
                      }}
                      onClick={() => handleEdit(m)}
                      title="Editar"
                    >
                      <FaEdit />
                    </button>
                    <button
                      style={{
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        color: "#b86b36",
                        fontSize: "1.2em",
                        display: "flex",
                        alignItems: "center"
                      }}
                      onClick={() => handleDelete(m)}
                      title="Eliminar"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Popup Editar */}
      {showEdit && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h3>Editar Materia Prima</h3>
            <form
              onSubmit={handleEditSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <input
                value={selected.nombre}
                onChange={e => setSelected({ ...selected, nombre: e.target.value })}
                required
                placeholder="Nombre"
              />
              <input
                value={selected.categoria}
                onChange={e => setSelected({ ...selected, categoria: e.target.value })}
                required
                placeholder="Categoría"
              />
              <input
                type="number"
                value={selected.cantidad}
                onChange={e => setSelected({ ...selected, cantidad: e.target.value })}
                required
                placeholder="Cantidad"
              />
              <input
                value={selected.unidad}
                onChange={e => setSelected({ ...selected, unidad: e.target.value })}
                required
                placeholder="Unidad"
              />
              <input
                type="number"
                value={selected.stockMinimo}
                onChange={e => setSelected({ ...selected, stockMinimo: e.target.value })}
                placeholder="Stock mínimo"
              />
              <input
                value={selected.proveedor}
                onChange={e => setSelected({ ...selected, proveedor: e.target.value })}
                placeholder="Proveedor"
              />
              <input
                type="number"
                step="0.01"
                value={selected.precioUnitario}
                onChange={e => setSelected({ ...selected, precioUnitario: e.target.value })}
                placeholder="Precio unitario"
              />
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                <button className="button" type="submit">Guardar</button>
                <button className="button" style={{ background: "#ccc", color: "#3b2c1a" }} onClick={() => setShowEdit(false)} type="button">Cancelar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Popup Eliminar */}
      {showDelete && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h3>¿Eliminar materia prima?</h3>
            <p>¿Seguro que deseas eliminar <b>{selected?.nombre}</b>?</p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <button className="button" style={{ background: "#b86b36" }} onClick={confirmDelete}>Sí, eliminar</button>
              <button className="button" style={{ background: "#ccc", color: "#3b2c1a" }} onClick={() => setShowDelete(false)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MateriaPrimaList;