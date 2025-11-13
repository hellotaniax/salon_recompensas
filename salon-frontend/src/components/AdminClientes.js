import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminClientes() {
  const API_URL = "http://localhost:3000";
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    fetchClientes();
  }, []);

  const fetchClientes = async () => {
    try {
      const res = await axios.get(`${API_URL}/clientes`);
      setClientes(res.data);
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al cargar los clientes");
    }
  };

  const handleEliminar = async (cedula) => {
    if (!window.confirm("¿Seguro que deseas eliminar este cliente?")) return;

    try {
      await axios.delete(`${API_URL}/clientes/${cedula}`);
      toast.success("✅ Cliente eliminado correctamente");
      fetchClientes(); // refrescar la lista
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al eliminar cliente");
    }
  };

  return (
    <div className="admin-container card">
      <h2>Administrar Clientes</h2>

      <table>
        <thead>
          <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Correo</th>
            <th>Puntos</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.cedula}>
              <td>{c.cedula}</td>
              <td>{c.nombre}</td>
              <td>{c.telefono}</td>
              <td>{c.correo}</td>
              <td>{c.puntos_acumulados}</td>
              <td>
                <button onClick={() => handleEliminar(c.cedula)}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
