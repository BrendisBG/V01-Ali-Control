import React, { useState } from "react";
import "../App.css";

function ActivateAccountForm({ onBack }) {
  const [codigo, setCodigo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!codigo) {
      setMensaje("⚠️ Ingresa el código de activación enviado a tu correo.");
      return;
    }
    setMensaje("✅ Cuenta activada correctamente. ¡Ya puedes iniciar sesión!");
  };

  return (
    <div className="register-card" style={{ position: "relative" }}>
      <button className="close-btn" onClick={onBack} title="Cerrar">✖</button>
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem", color: "#b86b36", fontWeight: 700 }}>
        Activar cuenta
      </h2>
      {mensaje && <p className="mensaje" style={{ textAlign: "center", marginBottom: "1rem" }}>{mensaje}</p>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
        <input
          type="text"
          name="codigo"
          placeholder="Código de activación"
          value={codigo}
          onChange={e => setCodigo(e.target.value)}
        />
        <button type="submit" className="button" style={{ width: "100%" }}>
          Activar cuenta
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

export default ActivateAccountForm;