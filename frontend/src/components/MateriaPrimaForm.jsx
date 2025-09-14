import React, { useState } from "react";

function MateriaPrimaForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    nombre: "",
    categoria: "",
    cantidad: "",
    unidad: "",
    stockMinimo: "",
    proveedor: "",
    precioUnitario: "",
  });
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMensaje("");
    try {
      const response = await fetch("http://localhost:5001/api/materias", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          cantidad: Number(formData.cantidad),
          stockMinimo: Number(formData.stockMinimo),
          precioUnitario: Number(formData.precioUnitario),
        }),
      });
      const data = await response.json();
      if (response.ok) {
        setMensaje("✅ Materia prima registrada correctamente.");
        setFormData({
          nombre: "",
          categoria: "",
          cantidad: "",
          unidad: "",
          stockMinimo: "",
          proveedor: "",
          precioUnitario: "",
        });
        if (onSuccess) onSuccess();
      } else {
        setMensaje(data.msg || "❌ Error al registrar materia prima.");
      }
    } catch (error) {
      setMensaje("❌ Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="register-card" style={{ maxWidth: 400, margin: "2rem auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Registrar Materia Prima</h2>
      {mensaje && <p style={{ textAlign: "center", marginBottom: "1rem" }}>{mensaje}</p>}
      <input
        name="nombre"
        placeholder="Nombre"
        value={formData.nombre}
        onChange={handleChange}
        required
        style={{ marginBottom: "1rem" }}
      />
      <select
        name="categoria"
        value={formData.categoria}
        onChange={handleChange}
        required
        style={{
          marginBottom: "1rem",
          width: "100%",
          maxWidth: "100%",
          padding: "0.5rem",
          borderRadius: "6px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
        }}
      >
        <option value="">Selecciona una categoría</option>
        <option value="Carnes">Carnes</option>
        <option value="Vegetales">Vegetales</option>
        <option value="Granos">Granos</option>
        <option value="Lácteos">Lácteos</option>
        <option value="Bebidas">Bebidas</option>
        <option value="Frutas">Frutas</option>
        <option value="Enlatados">Enlatados</option>
        <option value="Condimentos">Condimentos</option>
        <option value="Otros">Otros</option>
      </select>
      <input
        name="cantidad"
        type="number"
        placeholder="Cantidad"
        value={formData.cantidad}
        onChange={handleChange}
        required
        style={{ marginBottom: "1rem" }}
      />
      <input
        name="unidad"
        placeholder="Unidad (kg, litros, etc.)"
        value={formData.unidad}
        onChange={handleChange}
        required
        style={{ marginBottom: "1rem" }}
      />
      <input
        name="stockMinimo"
        type="number"
        placeholder="Stock mínimo"
        value={formData.stockMinimo}
        onChange={handleChange}
        style={{ marginBottom: "1rem" }}
      />
      <input
        name="proveedor"
        placeholder="Proveedor"
        value={formData.proveedor}
        onChange={handleChange}
        style={{ marginBottom: "1rem" }}
      />
      <input
        name="precioUnitario"
        type="number"
        step="0.01"
        placeholder="Precio unitario"
        value={formData.precioUnitario}
        onChange={handleChange}
        style={{ marginBottom: "1rem" }}
      />
      <button type="submit" className="button" disabled={loading} style={{ marginTop: "1rem" }}>
        {loading ? "Guardando..." : "Registrar"}
      </button>
    </form>
  );
}

export default MateriaPrimaForm;