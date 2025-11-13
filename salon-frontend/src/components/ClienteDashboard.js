import React, { useEffect, useState } from "react";
import { FaGift, FaStar } from "react-icons/fa";
import "./ClienteDashboard.css";

function ClienteDashboard({ cedula }) {
  const API_URL = "http://localhost:3000";
  const [premios, setPremios] = useState([]);
  const [puntos, setPuntos] = useState(0);

  useEffect(() => {
    fetch(`${API_URL}/premios`)
      .then((res) => res.json())
      .then((data) => setPremios(data))
      .catch((err) => console.error(err));

    fetch(`${API_URL}/clientes/${cedula}/puntos`)
      .then((res) => res.json())
      .then((data) => setPuntos(data.puntos_acumulados))
      .catch((err) => console.error(err));
  }, [cedula]);

  return (
    <div className="dashboard-container">
      {/* HEADER */}
      <header className="dashboard-header">
        <div className="cliente-info">
          <h2>Cartera</h2>
          <div className="puntos-acumulados">
            <FaStar className="icono" />
            <span>{puntos} puntos</span>
          </div>
        </div>
      </header>

      {/* PREMIO CARD */}
      <h3>Premios Disponibles</h3>
      <div className="premios-container">
        {premios.map((premio) => {
          const porcentaje = Math.min((puntos / premio.puntos_requeridos) * 100, 100);
          return (
            <div className="premio-card" key={premio.id_premio}>
              <FaGift className="premio-icon" />
              <h4>{premio.nombre}</h4>
              <p>{premio.descripcion}</p>
              <div className="barra-puntos">
                <div className="barra-progreso" style={{ width: `${porcentaje}%` }}></div>
              </div>
              <span className="puntos-necesarios">
                {premio.puntos_requeridos} pts
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ClienteDashboard;
