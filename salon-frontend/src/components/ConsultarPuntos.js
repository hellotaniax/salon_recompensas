import { useState } from "react";
import axios from "axios";

export default function ConsultarPuntos() {
  const API_URL = "http://localhost:3000";
  const [cedula, setCedula] = useState("");
  const [puntos, setPuntos] = useState(null);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.get(`${API_URL}/clientes/${cedula}/puntos`);
      setPuntos(res.data.puntos_acumulados);
    } catch {
      setPuntos("Error al consultar puntos");
    }
  };

  return (
    <div className = "admin-container">
      <h2>Consultar Puntos</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Cédula" value={cedula} onChange={e => setCedula(e.target.value)} required />
        <button type="submit">Consultar</button>
      </form>
      {puntos !== null && <p>Puntos acumulados: {puntos}</p>}
    </div>
  );
}
