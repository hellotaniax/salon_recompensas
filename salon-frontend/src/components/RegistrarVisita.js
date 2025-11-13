import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify"; // ✅ Importar toast

export default function RegistrarVisita() {
  const API_URL = "http://localhost:3000";
  const [cedula, setCedula] = useState("");
  const [servicios, setServicios] = useState([]);
  const [servicioSeleccionado, setServicioSeleccionado] = useState("");
  const [loading, setLoading] = useState(false);

  // Traer servicios al cargar el componente
  useEffect(() => {
    const fetchServicios = async () => {
      try {
        const res = await axios.get(`${API_URL}/servicios`);
        setServicios(res.data);
      } catch (err) {
        console.error("Error al traer servicios", err);
        toast.error("❌ Error al cargar servicios");
      }
    };
    fetchServicios();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return; // evita doble clic
    if (!cedula || !servicioSeleccionado) {
      toast.warn("⚠️ Debe ingresar cédula y seleccionar un servicio");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API_URL}/visitas`, {
        cliente_cedula: cedula,
        servicio_id: servicioSeleccionado,
      });

      // ✅ Mostrar notificación de éxito
      toast.success(res.data.mensaje || "✅ Visita registrada correctamente");

      // Limpiar formulario
      setCedula("");
      setServicioSeleccionado("");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.mensaje || "❌ Error al registrar visita");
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
    </div>
  );
}
