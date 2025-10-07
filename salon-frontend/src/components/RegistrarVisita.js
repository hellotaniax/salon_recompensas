import { useState, useEffect } from "react";
import axios from "axios";

export default function RegistrarVisita() {
  const [cedula, setCedula] = useState("");
  const [servicios, setServicios] = useState([]);
  const [servicioSeleccionado, setServicioSeleccionado] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [loading, setLoading] = useState(false);

  // Traer servicios al cargar el componente
  useEffect(() => {
    const fetchServicios = async () => {
      try {
        const res = await axios.get("http://localhost:3000/servicios");
        setServicios(res.data);
      } catch (err) {
        console.error("Error al traer servicios", err);
      }
    };
    fetchServicios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // evita doble clic
    if (!cedula || !servicioSeleccionado) {
      setMensaje("Debe ingresar cédula y seleccionar un servicio");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:3000/visitas", {
        cliente_cedula: cedula,
        servicio_id: servicioSeleccionado,
      });
      setMensaje(res.data.mensaje || "Visita registrada correctamente");
      setCedula("");
      setServicioSeleccionado("");
    } catch (err) {
      console.error(err);
      setMensaje(err.response?.data?.mensaje || "Error al registrar visita");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-container">
      <h2>Registrar Visita</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Cédula del cliente"
          value={cedula}
          onChange={(e) => setCedula(e.target.value)}
          required
        />
        <select
          value={servicioSeleccionado}
          onChange={(e) => setServicioSeleccionado(e.target.value)}
          required
        >
          <option value="">-- Selecciona un servicio --</option>
          {servicios.map((servicio) => (
            <option key={servicio.id_servicio} value={servicio.id_servicio}>
              {servicio.nombre} (${servicio.precio})
            </option>
          ))}
        </select>
        <button type="submit" disabled={loading}>
          {loading ? "Registrando..." : "Registrar Visita"}
        </button>
      </form>
      {mensaje && <p className={mensaje.includes("Error") ? "error" : "success"}>{mensaje}</p>}
    </div>
  );
}
