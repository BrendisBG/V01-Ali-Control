import React, { useState } from "react";
import "../App.css";

function ForgotPasswordForm({ onBack }) {
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!correo) {
      setMensaje("⚠️ Ingresa tu correo electrónico");
      return;
    }
    setMensaje("📧 Si el correo está registrado, recibirás instrucciones para restablecer tu contraseña.");
  };

  return (
    <div className="register-card" style={{ position: "relative" }}>
      <button className="close-btn" onClick={onBack} title="Cerrar">✖</button>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#b86b36", fontWeight: 700 }}>
        Recuperar contraseña
      </h2>
      {mensaje && <p className="mensaje" style={{ textAlign: "center", marginBottom: "1rem" }}>{mensaje}</p>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        <input
          type="email"
          name="correo"
          placeholder="Correo electrónico"
          value={correo}
          onChange={e => setCorreo(e.target.value)}
        />
        <button type="submit" className="button" style={{ width: "100%" }}>
          Enviar instrucciones
        </button>
        <button
          type="button"
          className="button"
          style={{ width: "100%", background: "#e7cba9", color: "#b86b36" }}
          onClick={onBack}
        >
          Volver
        </button>
      </form>
    </div>
  );
}

export default ForgotPasswordForm;