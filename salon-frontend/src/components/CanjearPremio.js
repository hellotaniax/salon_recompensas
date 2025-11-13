import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function CanjearPremio() {
  const API_URL = "http://localhost:3000";
  const [cedula, setCedula] = useState("");
  const [premios, setPremios] = useState([]);
  const [premioSeleccionado, setPremioSeleccionado] = useState("");

  // Traer premios desde el backend al cargar el componente
  useEffect(() => {
    const fetchPremios = async () => {
      try {
        const res = await axios.get(`${API_URL}/premios`);
        setPremios(res.data);
      } catch (err) {
        console.error("Error al traer premios", err);
        toast.error("❌ Error al cargar los premios");
      }
    };
    fetchPremios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!premioSeleccionado || !cedula) {
      toast.warn("⚠️ Debe ingresar cédula y seleccionar un premio");
      return;
    }

    try {
      const res = await axios.post(
        `${API_URL}/clientes/${cedula}/canjear/${premioSeleccionado}`
      );
      toast.success(res.data.mensaje || "✅ Premio canjeado correctamente");
      setCedula("");
      setPremioSeleccionado("");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.mensaje || "❌ Error al canjear premio");
    }
  };

  return (
    <div className="admin-container card">
      <h2>Canjear Premio</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Cédula del cliente"
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          required
        />
        <select
          value={premioSeleccionado}
          onChange={(e) => setPremioSeleccionado(e.target.value)}
          required
        >
          <option value="">-- Selecciona un premio --</option>
          {premios.map((premio) => (
            <option key={premio.id_premio} value={premio.id_premio}>
              {premio.nombre} ({premio.puntos_requeridos} puntos) -{" "}
              {premio.descripcion}
            </option>
          ))}
        </select>
        <button type="submit">Canjear Premio</button>
      </form>
    </div>
  );
}
