import React from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import RegistrarCliente from "./components/RegistrarCliente";
import ConsultarPuntos from "./components/ConsultarPuntos";
import RegistrarVisita from "./components/RegistrarVisita";
import Historial from "./components/Historial";
import CanjearPremio from "./components/CanjearPremio";
import AdminServicios from "./components/AdminServicios";
import AdminPremios from "./components/AdminPremios";
import AdminClientes from "./components/AdminClientes";
import Header from "./layout/Header";


import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="container">
        <Header />

        {/* Navegación con NavLink */}
        <nav className="nav">
          <NavLink to="/clientes" className={({ isActive }) => (isActive ? "active" : "")}>
            Clientes
          </NavLink>
          <NavLink to="/visitas" className={({ isActive }) => (isActive ? "active" : "")}>
            Visitas
          </NavLink>
          <NavLink to="/canje" className={({ isActive }) => (isActive ? "active" : "")}>
            Canjear Premios
          </NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? "active" : "")}>
            Administración
          </NavLink>
        </nav>

        {/* Rutas */}
        <div className="vista">
          <Routes>
            <Route
              path="/clientes"
              element={
                <>
                  <RegistrarCliente />
                  <ConsultarPuntos />
                </>
              }
            />
            <Route
              path="/visitas"
              element={
                <>
                  <RegistrarVisita />
                  <Historial />
                </>
              }
            />
            <Route path="/canje" element={<CanjearPremio />} />
            <Route
              path="/admin"
              element={
                <>
                  <AdminClientes />
                  <AdminServicios />
                  <AdminPremios />
                </>
              }
            />
            {/* Ruta por defecto */}
            <Route
              path="*"
              element={
                <>
                  <RegistrarCliente />
                  <ConsultarPuntos />
                </>
              }
            />
          </Routes>
        </div>

        {/* 🔔 Notificaciones */}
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
