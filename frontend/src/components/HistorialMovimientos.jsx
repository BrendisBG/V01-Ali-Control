import React, { useEffect, useState } from "react";

function HistorialMovimientos() {
  const [movimientos, setMovimientos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5001/api/movimientos")
      .then(res => res.json())
      .then(data => {
        setMovimientos(data);
        setLoading(false);
      });
  }, []);


  const getMateriaNombre = (mov) => {
    if (mov.materiaPrima && typeof mov.materiaPrima === "object" && mov.materiaPrima.nombre) {
      return mov.materiaPrima.nombre;
    }
    return mov.materiaPrima;
  };

  return (
    <div className="register-card" style={{ maxWidth: 700, margin: "2rem auto" }}>
      <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Historial de Movimientos</h2>
      {loading ? (
        <p>Cargando...</p>
      ) : movimientos.length === 0 ? (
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
            </tr>
          </thead>
          <tbody>
            {movimientos.map(m => (
              <tr key={m._id} style={{ borderBottom: "1px solid #ddd" }}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{new Date(m.fecha).toLocaleDateString()}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{getMateriaNombre(m)}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.tipo}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.cantidad}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{m.descripcion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HistorialMovimientos;