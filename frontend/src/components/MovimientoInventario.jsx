import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function MovimientoInventario() {
  const [materias, setMaterias] = useState([]);
  const [movimientos, setMovimientos] = useState([]);
  const [form, setForm] = useState({
    materiaPrima: "",
    tipo: "entrada",
    cantidad: "",
    descripcion: "",
    fecha: new Date().toISOString().slice(0, 10),
  });
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  // Para editar/eliminar
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5001/api/materias")
      .then(res => res.json())
      .then(data => setMaterias(data));
    fetchMovimientos();
  }, []);

  const fetchMovimientos = () => {
    fetch("http://localhost:5001/api/movimientos")
      .then(res => res.json())
      .then(data => setMovimientos(data));
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setMensaje("");
    try {
      const res = await fetch("http://localhost:5001/api/movimientos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMensaje("✅ Movimiento registrado.");
        setForm({
          materiaPrima: "",
          tipo: "entrada",
          cantidad: "",
          descripcion: "",
          fecha: new Date().toISOString().slice(0, 10),
        });
        fetchMovimientos();
      } else {
        setMensaje("❌ Error al registrar movimiento.");
      }
    } catch {
      setMensaje("❌ Error de conexión.");
    }
    setLoading(false);
  };

  const getMateriaNombre = (mov) => {
    if (mov.materiaPrima && typeof mov.materiaPrima === "object" && mov.materiaPrima.nombre) {
      return mov.materiaPrima.nombre;
    }
    const found = materias.find(m => m._id === mov.materiaPrima);
    return found ? found.nombre : mov.materiaPrima;
  };

  // Editar movimiento
  const handleEdit = (mov) => {
    setSelected({ ...mov, materiaPrima: mov.materiaPrima?._id || mov.materiaPrima });
    setShowEdit(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:5001/api/movimientos/${selected._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selected),
    });
    setShowEdit(false);
    setSelected(null);
    fetchMovimientos();
  };

  // Eliminar movimiento
  const handleDelete = (mov) => {
    setSelected(mov);
    setShowDelete(true);
  };

  const confirmDelete = async () => {
    await fetch(`http://localhost:5001/api/movimientos/${selected._id}`, {
      method: "DELETE"
    });
    setShowDelete(false);
    setSelected(null);
    fetchMovimientos();
  };

  // CORRECCIÓN: Mostrar la fecha en formato colombiano y con el día correcto
  const formatFechaColombia = (fecha) => {
    if (!fecha) return "";
    // Si la fecha viene como string, asegúrate de crear el objeto Date correctamente
    const dateObj = new Date(fecha);
    return dateObj.toLocaleDateString("es-CO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    });
  };

  return (
    <div>
      <div className="register-card" style={{ maxWidth: 420, margin: "2rem auto" }}>
        <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Registrar Movimiento</h2>
        {mensaje && <p style={{ textAlign: "center", marginBottom: "1rem" }}>{mensaje}</p>}
        <form onSubmit={handleSubmit}>
          <select
            name="materiaPrima"
            value={form.materiaPrima}
            onChange={handleChange}
            required
            style={{ marginBottom: "1rem" }}
          >
            <option value="">Selecciona materia prima</option>
            {materias.map(m => (
              <option key={m._id} value={m._id}>{m.nombre}</option>
            ))}
          </select>
          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            required
            style={{ marginBottom: "1rem" }}
          >
            <option value="entrada">Entrada</option>
            <option value="salida">Salida</option>
            <option value="ajuste">Ajuste</option>
          </select>
          <input
            name="cantidad"
            type="number"
            placeholder="Cantidad"
            value={form.cantidad}
            onChange={handleChange}
            required
            style={{ marginBottom: "1rem" }}
          />
          <input
            name="descripcion"
            placeholder="Descripción (opcional)"
            value={form.descripcion}
            onChange={handleChange}
            style={{ marginBottom: "1rem" }}
          />
          <input
            name="fecha"
            type="date"
            value={form.fecha}
            onChange={handleChange}
            required
            style={{ marginBottom: "1rem" }}
          />
          <button className="button" type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Registrar"}
          </button>
        </form>
      </div>

      <div className="register-card" style={{ maxWidth: 700, margin: "2rem auto" }}>
        <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Listado de Movimientos</h2>
        {movimientos.length === 0 ? (
          <p style={{ textAlign: "center" }}>No hay movimientos registrados.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Fecha</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Materia Prima</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Tipo</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Cantidad</th>
                <th style={{ border: "1px solid #ddd", padding: "8px" }}>Descripción</th>
                <th style={{ border: "1px solid #ddd", padding: "8px", textAlign: "center" }}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {movimientos.map(m => (
                <tr key={m._id} style={{ borderBottom: "1px solid #ddd" }}>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                    {formatFechaColombia(m.fecha)}
                  </td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{getMateriaNombre(m)}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.tipo}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.cantidad}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.descripcion}</td>
                  <td style={{ border: "1px solid #ddd", padding: "8px", textAlign: "center" }}>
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
              <h3>Editar Movimiento</h3>
              <form
                onSubmit={handleEditSubmit}
                style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
              >
                <select
                  name="materiaPrima"
                  value={selected.materiaPrima}
                  onChange={e => setSelected({ ...selected, materiaPrima: e.target.value })}
                  required
                >
                  <option value="">Selecciona materia prima</option>
                  {materias.map(m => (
                    <option key={m._id} value={m._id}>{m.nombre}</option>
                  ))}
                </select>
                <select
                  name="tipo"
                  value={selected.tipo}
                  onChange={e => setSelected({ ...selected, tipo: e.target.value })}
                  required
                >
                  <option value="entrada">Entrada</option>
                  <option value="salida">Salida</option>
                  <option value="ajuste">Ajuste</option>
                </select>
                <input
                  name="cantidad"
                  type="number"
                  value={selected.cantidad}
                  onChange={e => setSelected({ ...selected, cantidad: e.target.value })}
                  required
                  placeholder="Cantidad"
                />
                <input
                  name="descripcion"
                  value={selected.descripcion}
                  onChange={e => setSelected({ ...selected, descripcion: e.target.value })}
                  placeholder="Descripción"
                />
                <input
                  name="fecha"
                  type="date"
                  value={selected.fecha?.slice(0, 10)}
                  onChange={e => setSelected({ ...selected, fecha: e.target.value })}
                  required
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
              <h3>¿Eliminar movimiento?</h3>
              <p>¿Seguro que deseas eliminar este movimiento?</p>
              <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
                <button className="button" style={{ background: "#b86b36" }} onClick={confirmDelete}>Sí, eliminar</button>
                <button className="button" style={{ background: "#ccc", color: "#3b2c1a" }} onClick={() => setShowDelete(false)}>Cancelar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MovimientoInventario;