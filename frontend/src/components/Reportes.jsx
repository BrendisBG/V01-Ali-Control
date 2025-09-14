import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Reportes() {
  const [materias, setMaterias] = useState([]);
  const [movimientos, setMovimientos] = useState([]);
  const [filtros, setFiltros] = useState({
    materiaPrima: "",
    fechaInicio: "",
    fechaFin: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5001/api/materias")
      .then(res => res.json())
      .then(data => setMaterias(data));
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFiltros({ ...filtros, [name]: value });
  };

  const handleBuscar = async e => {
    e.preventDefault();
    setLoading(true);
    let url = "http://localhost:5001/api/movimientos?";
    if (filtros.materiaPrima) url += `materiaPrima=${filtros.materiaPrima}&`;
    if (filtros.fechaInicio) url += `fechaInicio=${filtros.fechaInicio}&`;
    if (filtros.fechaFin) url += `fechaFin=${filtros.fechaFin}&`;
    const res = await fetch(url);
    const data = await res.json();
    setMovimientos(data);
    setLoading(false);
  };

  // Función para exportar a Excel
  const exportarExcel = () => {
    if (movimientos.length === 0) return;
    const data = movimientos.map(m => ({
      Fecha: new Date(m.fecha).toLocaleDateString(),
      "Materia Prima": m.materiaPrima?.nombre || m.materiaPrima,
      Tipo: m.tipo,
      Cantidad: m.cantidad,
      Descripción: m.descripcion,
    }));

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Movimientos");

    // Generar archivo Excel
    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    const file = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(file, "reporte_movimientos.xlsx");
  };

  
  const getMateriaNombre = (mov) => {
    if (mov.materiaPrima && typeof mov.materiaPrima === "object" && mov.materiaPrima.nombre) {
      return mov.materiaPrima.nombre;
    }
    return mov.materiaPrima;
  };

  return (
    <div className="register-card" style={{ maxWidth: 800, margin: "2rem auto" }}>
      <h2 style={{ color: "#b86b36", marginBottom: "1rem" }}>Reportes de Movimientos</h2>
      <form onSubmit={handleBuscar} style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
        <select
          name="materiaPrima"
          value={filtros.materiaPrima}
          onChange={handleChange}
          style={{ minWidth: 180 }}
        >
          <option value="">Todas las materias primas</option>
          {materias.map(m => (
            <option key={m._id} value={m._id}>{m.nombre}</option>
          ))}
        </select>
        <input
          type="date"
          name="fechaInicio"
          value={filtros.fechaInicio}
          onChange={handleChange}
        />
        <input
          type="date"
          name="fechaFin"
          value={filtros.fechaFin}
          onChange={handleChange}
        />
        <button className="button" type="submit" disabled={loading}>
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </form>
      {movimientos.length === 0 ? (
        <p style={{ textAlign: "center" }}>No hay movimientos para los filtros seleccionados.</p>
      ) : (
        <>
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
          <button onClick={exportarExcel} className="button" style={{ marginTop: "1rem" }}>
            Exportar a Excel
          </button>
        </>
      )}
    </div>
  );
}

export default Reportes;