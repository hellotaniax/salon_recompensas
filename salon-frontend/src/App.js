import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from "react-router-dom";
import Header from "./layout/Header";
import Login from "./components/Login";
import ClienteDashboard from "./components/ClienteDashboard";
import RegistrarCliente from "./components/RegistrarCliente";
import ConsultarPuntos from "./components/ConsultarPuntos";
import RegistrarVisita from "./components/RegistrarVisita";
import Historial from "./components/Historial";
import CanjearPremio from "./components/CanjearPremio";
import AdminServicios from "./components/AdminServicios";
import AdminPremios from "./components/AdminPremios";
import AdminClientes from "./components/AdminClientes";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  const [user, setUser] = useState(null); // { cedula, rol }

  if (!user) {
    return <Login setUser={setUser} />;
  }

  const isAdmin = user.rol === "admin";

  return (
    <Router>
      <div className="container">
        <Header user={user}
          logout={() => setUser(null)} />

        {/* Navegación según rol */}
        <nav className="nav">
          {isAdmin ? (
            <>
              <NavLink to="/clientes">Clientes</NavLink>
              <NavLink to="/visitas">Visitas</NavLink>
              <NavLink to="/canje">Canjear Premios</NavLink>
              <NavLink to="/admin">Administración</NavLink>
            </>
          ) : (
            <Navigate to="/cliente-dashboard" replace/>
          )}
        </nav>

        {/* Rutas según rol */}
        <div className="vista">
          <Routes>
            {isAdmin ? (
              <>
                <Route path="/clientes" element={<><RegistrarCliente /><ConsultarPuntos /></>} />
                <Route path="/visitas" element={<><RegistrarVisita /><Historial /></>} />
                <Route path="/canje" element={<CanjearPremio />} />
                <Route path="/admin" element={<><AdminClientes /><AdminServicios /><AdminPremios /></>} />
                <Route path="*" element={<><RegistrarCliente /><ConsultarPuntos /></>} />
              </>
            ) : (
              <>
                <Route path="/cliente-dashboard" element={<ClienteDashboard cedula={user.cedula} />} />
                <Route path="*" element={<ClienteDashboard cedula={user.cedula} />} />
              </>
            )}
          </Routes>
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="colored"
        />
      </div>
    </Router>
  );
}

export default App;
