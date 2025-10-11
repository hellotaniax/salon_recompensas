import { useState } from "react";
import axios from "axios";

export default function Historial() {
  const [cedula, setCedula] = useState("");
  const [historial, setHistorial] = useState([]);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.get(`http://localhost:3000/clientes/${cedula}/historial`);
      setHistorial(res.data);
    } catch (err) {
      console.error(err);
      setHistorial([]);
    }
  };

  return (
    <div className = "admin-container">
      <h2>Historial de Visitas</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Cédula del cliente" value={cedula} onChange={e => setCedula(e.target.value)} required />
        <button type="submit">Consultar Historial</button>
      </form>
      {historial.length > 0 && (
        <table border="1" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Servicio</th>
              <th>Precio</th>
            </tr>
          </thead>
          <tbody>
            {historial.map(visita => (
              <tr key={visita.id_visita}>
                <td>{new Date(visita.fecha_visita).toLocaleDateString()}</td>
                <td>{visita.servicio}</td>
                <td>{visita.precio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
