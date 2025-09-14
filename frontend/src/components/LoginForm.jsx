import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LoginForm({ onRegister, onClose, onForgot, onLogin }) {
  const [formData, setFormData] = useState({
    correo: "",
    password: "",
  });
  const [mensaje, setMensaje] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.correo || !formData.password) {
      setMensaje("⚠️ Ingresa tu correo y contraseña");
      return;
    }

    
    const response = await fetch("http://localhost:5001/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();
    if (response.ok) {
      onLogin(data.user); 
      setMensaje("✅ Inicio de sesión exitoso.");
      navigate("/panel"); 
    } else {
      setMensaje(`❌ ${data.message || "Error en el inicio de sesión"}`);
    }
  };

  return (
    <div className="register-card" style={{ position: "relative" }}>
      <button className="close-btn" onClick={onClose} title="Cerrar">✖</button>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#b86b36", fontWeight: 700 }}>
        Inicia sesión en <span style={{ color: "#3b2c1a" }}>Ali Control</span>
      </h2>
      {mensaje && <p className="mensaje" style={{ textAlign: "center", marginBottom: "1rem" }}>{mensaje}</p>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        <input
          type="email"
          name="correo"
          placeholder="Correo electrónico"
          value={formData.correo}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Contraseña"
          value={formData.password}
          onChange={handleChange}
        />
        <button type="submit" className="button" style={{ width: "100%" }}>
          Iniciar sesión
        </button>
      </form>
      <div style={{ marginTop: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        <button
          type="button"
          className="button"
          style={{
            width: "100%",
            background: "#e7cba9",
            color: "#b86b36",
            marginBottom: "0.2em",
          }}
          onClick={onRegister}
        >
          ¿No tienes cuenta? Crear cuenta
        </button>
        <a
          href="#"
          style={{
            color: "#b86b36",
            textDecoration: "underline",
            fontSize: "0.98em",
            background: "none",
            border: "none",
            marginTop: "0.2em",
            cursor: "pointer",
          }}
          onClick={e => {
            e.preventDefault();
            onForgot();
          }}
        >
          ¿Olvidaste tu contraseña?
        </a>
      </div>
    </div>
  );
}

export default LoginForm;