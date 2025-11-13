import React, { useState } from "react";
import "./Login.css";


function Login({ setUser }) {
  const API_URL = "http://localhost:3000";
  const [cedula, setCedula] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!cedula) return setError("Ingresa tu cédula");

    try {
      const res = await fetch(`${API_URL}/login/${cedula}`);
      if (!res.ok) throw new Error("Usuario no encontrado");
      const data = await res.json();
      setUser({ cedula: data.cedula, rol: data.rol });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <input
          type="text"
          placeholder="Ingresa tu cédula"
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        {error && <p className="login-error">{error}</p>}
        <button onClick={handleLogin}>Entrar</button>
      </div>
    </div>
  );
}

export default Login;
