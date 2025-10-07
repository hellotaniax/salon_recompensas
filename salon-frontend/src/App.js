import React, { useState } from "react";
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
  const [vista, setVista] = useState("clientes");

  return (
    <div className="container">
      <Header />

      {/* Navegación */}
      <nav className="nav">
        <button
          className={vista === "clientes" ? "active" : ""}
          onClick={() => setVista("clientes")}
        >
          Clientes
        </button>
        <button
          className={vista === "visitas" ? "active" : ""}
          onClick={() => setVista("visitas")}
        >
          Visitas
        </button>
        <button
          className={vista === "canje" ? "active" : ""}
          onClick={() => setVista("canje")}
        >
          Canjear Premios
        </button>
        <button
          className={vista === "admin" ? "active" : ""}
          onClick={() => setVista("admin")}
        >
          Administración
        </button>
      </nav>

      {/* Vistas dinámicas */}
      <div className="vista">
        {vista === "clientes" && (
          <>
            <RegistrarCliente />
            <ConsultarPuntos />
          </>
        )}

        {vista === "visitas" && (
          <>
            <RegistrarVisita />
            <Historial />
          </>
        )}

        {vista === "canje" && <CanjearPremio />}

        {vista === "admin" && (
          <>
            <AdminClientes />
            <AdminServicios />
            <AdminPremios />
          </>
        )}
      </div>

      {/* 🔔 Contenedor global de notificaciones */}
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
  );
}

export default App;
