import React, { useState } from "react";
import "../App.css";

function RegisterForm({ onClose, onActivate }) {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    cedula: "",
    correo: "",
    password: "",
    confirmPassword: "",
  });

  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.nombre ||
      !formData.apellido ||
      !formData.cedula ||
      !formData.correo ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setMensaje("⚠️ Todos los campos son obligatorios");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setMensaje("⚠️ Las contraseñas no coinciden");
      return;
    }

    setLoading(true);
    setMensaje("");

    try {
      const response = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: formData.nombre,
          apellido: formData.apellido,
          cedula: formData.cedula,
          correo: formData.correo,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMensaje("✅ Registro exitoso. Revisa tu correo para activar tu cuenta.");
        setTimeout(() => {
          if (onActivate) onActivate();
        }, 1500);
      } else {
        setMensaje(data.msg || "❌ Error al registrar usuario.");
      }
    } catch (error) {
      setMensaje("❌ Error de conexión con el servidor.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-card" style={{ position: "relative" }}>
      <button className="close-btn" onClick={onClose} title="Cerrar">
        ✖
      </button>
      <h2
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          color: "#b86b36",
          fontWeight: 700,
        }}
      >
        Crea una cuenta en <span style={{ color: "#3b2c1a" }}>Ali Control</span>
      </h2>
      {mensaje && (
        <p className="mensaje" style={{ textAlign: "center", marginBottom: "1rem" }}>
          {mensaje}
        </p>
      )}
      <form onSubmit={handleSubmit} className="register-form-2col">
        <div className="col">
          <input
            type="text"
            name="nombre"
            placeholder="Nombre"
            value={formData.nombre}
            onChange={handleChange}
          />
          <input
            type="text"
            name="apellido"
            placeholder="Apellido"
            value={formData.apellido}
            onChange={handleChange}
          />
          <input
            type="text"
            name="cedula"
            placeholder="Número de cédula"
            value={formData.cedula}
            onChange={handleChange}
          />
          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={formData.correo}
            onChange={handleChange}
          />
        </div>
        <div className="col">
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Repetir contraseña"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <button
            type="submit"
            className="button"
            style={{ width: "100%", marginTop: "0.5em" }}
            disabled={loading}
          >
            {loading ? "Cargando..." : "Registrarse"}
          </button>
          <button
            type="button"
            className="button"
            style={{
              width: "100%",
              background: "#e7cba9",
              color: "#b86b36",
              marginTop: "0.5em",
            }}
            onClick={onClose}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterForm;
