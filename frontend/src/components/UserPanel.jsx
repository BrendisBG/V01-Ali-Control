import React, { useState } from "react";
import MateriaPrimaForm from "./MateriaPrimaForm";
import MateriaPrimaList from "./MateriaPrimaList";
import MovimientoInventario from "./MovimientoInventario";
import HistorialMovimientos from "./HistorialMovimientos";
import AlertasStock from "./AlertasStock";
import Reportes from "./Reportes";

const menuOptions = [
  { key: "inventario", label: "Inventario Materias Primas" },
  { key: "registro", label: "Registrar Materia Prima" },
  { key: "movimientos", label: "Movimiento Inventario" },
  { key: "historial", label: "Historial de Movimientos" },
  { key: "alertas", label: "Alerta de Stock Bajo" },
  { key: "reportes", label: "Reportes" },
];

function UserPanel({ usuario, onLogout }) {
  const [selected, setSelected] = useState("inventario");
  const [foto, setFoto] = useState(null);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setFoto(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f7f3ee" }}>
      {/* Menú vertical */}
      <nav style={{
        width: 220,
        background: "#e7cba9",
        padding: "2rem 1rem",
        boxShadow: "2px 0 8px #0001"
      }}>
        {/* Nombre de la app y icono */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <span style={{
            fontSize: "2rem",
            marginRight: "0.5rem",
            verticalAlign: "middle"
          }}>🍽️</span>
          <span style={{
            color: "#b86b36",
            fontWeight: 700,
            fontSize: "1.3rem",
            verticalAlign: "middle"
          }}>Ali-Control</span>
        </div>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {menuOptions.map(opt => (
            <li key={opt.key}>
              <button
                style={{
                  width: "100%",
                  padding: "0.8rem",
                  marginBottom: "0.5rem",
                  background: selected === opt.key ? "#b86b36" : "#fff",
                  color: selected === opt.key ? "#fff" : "#b86b36",
                  border: "none",
                  borderRadius: "6px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "0.2s"
                }}
                onClick={() => setSelected(opt.key)}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
        {/* Botón de cerrar sesión */}
        <button
          className="button"
          style={{
            width: "100%",
            marginTop: "2rem",
            background: "#b86b36",
            color: "#fff",
            borderRadius: "6px"
          }}
          onClick={onLogout}
        >
          Cerrar sesión
        </button>
      </nav>

      {/* Panel principal */}
      <main style={{ flex: 1, padding: "2rem" }}>
        {/* Datos del usuario */}
        <div className="register-card" style={{
          marginBottom: "2rem",
          background: "#fff",
          boxShadow: "0 2px 8px #0001",
          padding: "1.5rem 2rem",
          borderRadius: "10px",
          display: "flex",
          alignItems: "center",
          gap: "2rem"
        }}>
          {/* Foto de perfil */}
          <div style={{ textAlign: "center" }}>
            <label htmlFor="fotoPerfil">
              <img
                src={foto || "https://ui-avatars.com/api/?name=" + encodeURIComponent(usuario?.nombre || "U") + "&background=e7cba9&color=b86b36&size=128"}
                alt="Foto de perfil"
                style={{
                  width: 90,
                  height: 90,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "3px solid #e7cba9",
                  cursor: "pointer"
                }}
              />
            </label>
            <input
              id="fotoPerfil"
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={handleFotoChange}
            />
            <div style={{ fontSize: "0.9rem", color: "#b86b36", marginTop: "0.5rem" }}>
              <span style={{ cursor: "pointer" }}>Cambiar foto</span>
              <br />
              <button
                type="button"
                style={{
                  background: "none",
                  border: "none",
                  color: "#b86b36",
                  textDecoration: "underline",
                  cursor: "pointer",
                  fontSize: "0.9rem",
                  marginTop: "0.3rem"
                }}
                onClick={() => {
                  setFoto(null);
                  fetch(`http://localhost:5001/api/users/foto/${usuario.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ fotoPerfil: "" }),
                  });
                }}
              >
                Eliminar foto
              </button>
            </div>
          </div>
          {/* Datos */}
          <div style={{ flex: 1 }}>
            <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Datos del usuario</h2>
            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
              <div><strong>Nombre:</strong> {usuario?.nombre}</div>
              <div><strong>Apellido:</strong> {usuario?.apellido}</div>
              <div><strong>Correo:</strong> {usuario?.correo}</div>
              <div><strong>Rol:</strong> {usuario?.rol}</div>
            </div>
          </div>
        </div>

        {/* Secciones según menú */}
        {selected === "inventario" && <MateriaPrimaList />}
        {selected === "registro" && <MateriaPrimaForm />}
        {selected === "movimientos" && <MovimientoInventario />}
        {selected === "historial" && <HistorialMovimientos />}
        {selected === "alertas" && <AlertasStock />}
        {selected === "reportes" && <Reportes />}
      </main>
    </div>
  );
}

export default UserPanel;