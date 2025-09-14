import React, { useEffect, useState } from "react";

function AlertasStock() {
  const [alertas, setAlertas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/api/materias/stock-bajo")
      .then(res => res.json())
      .then(data => {
        setAlertas(data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="register-card" style={{ maxWidth: 600, margin: "2rem auto" }}>
      <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>🔔 Alerta de Stock Bajo</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : alertas.length === 0 ? (
        <p style={{ textAlign: "center" }}>No hay materias primas con stock bajo.</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#ffe5b4" }}>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Cantidad</th>
              <th>Unidad</th>
              <th>Stock Mínimo</th>
              <th>Proveedor</th>
            </tr>
          </thead>
          <tbody>
            {alertas.map(m => (
              <tr key={m._id} style={{ background: "#fff3e0" }}>
                <td style={{ color: "#b86b36", fontWeight: "bold" }}>{m.nombre}</td>
                <td>{m.categoria}</td>
                <td>{m.cantidad}</td>
                <td>{m.unidad}</td>
                <td>{m.stockMinimo}</td>
                <td>{m.proveedor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AlertasStock;