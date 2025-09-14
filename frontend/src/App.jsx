import { useState } from "react";
import {  Routes, Route, useNavigate, Navigate } from "react-router-dom";
import "./App.css";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import ForgotPasswordForm from "./components/ForgotPasswordForm";
import ActivateAccountForm from "./components/ActivateAccountForm";
import UserPanel from "./components/UserPanel";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="container mx-auto mt-10 text-center">
      <div className="main-card">
        <h1 className="text-blue-600 text-3xl font-bold">
          🍽️ Ali-Control
        </h1>
        <p className="mt-2">Bienvenido al sistema de control de materias primas</p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="button" onClick={() => navigate("/login")}>
            Iniciar sesión
          </button>
          <button className="button" onClick={() => navigate("/register")}>
            Crear cuenta
          </button>
        </div>
      </div>
    </div>
  );
}

// Wrapper para LoginForm
function LoginWrapper({ setUsuario }) {
  const navigate = useNavigate();
  return (
    <LoginForm
      onRegister={() => navigate("/register")}
      onForgot={() => navigate("/forgot")}
      onClose={() => navigate("/")}
      onLogin={user => {
        setUsuario(user);
        navigate("/panel");
      }}
    />
  );
}

function RegisterWrapper() {
  const navigate = useNavigate();
  return (
    <RegisterForm
      onClose={() => navigate("/")}
      onActivate={() => navigate("/activate")}
    />
  );
}


function ForgotWrapper() {
  const navigate = useNavigate();
  return <ForgotPasswordForm onBack={() => navigate("/login")} />;
}


function ActivateWrapper() {
  const navigate = useNavigate();
  return <ActivateAccountForm onBack={() => navigate("/login")} />;
}

function App() {
  const [usuario, setUsuario] = useState(null);

  return (

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginWrapper setUsuario={setUsuario} />} />
        <Route path="/register" element={<RegisterWrapper />} />
        <Route path="/forgot" element={<ForgotWrapper />} />
        <Route path="/activate" element={<ActivateWrapper />} />
        <Route
          path="/panel"
          element={
            usuario
              ? <UserPanel usuario={usuario} onLogout={() => { 
                  setUsuario(null);
                  window.location.href = "/";
                }} />
              : <Navigate to="/login" />
          }
        />
      </Routes>
  );
}

export default App;


