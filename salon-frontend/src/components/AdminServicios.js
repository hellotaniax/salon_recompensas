import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminServicios() {
  const [servicios, setServicios] = useState([]);
  const [form, setForm] = useState({ nombre: "", precio: "", duracion: "", descripcion: "" });
  const [editarId, setEditarId] = useState(null);

  useEffect(() => {
    fetchServicios();
  }, []);

  const fetchServicios = async () => {
    try {
      const res = await axios.get("http://localhost:3000/servicios");
      setServicios(res.data);
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al cargar los servicios");
    }
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editarId) {
        await axios.put(`http://localhost:3000/servicios/${editarId}`, form);
        toast.success("✅ Servicio actualizado correctamente");
      } else {
        await axios.post("http://localhost:3000/servicios", form);
        toast.success("✅ Servicio creado correctamente");
      }
      setForm({ nombre: "", precio: "", duracion: "", descripcion: "" });
      setEditarId(null);
      fetchServicios();
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al guardar servicio");
    }
  };

  const handleEditar = (servicio) => {
    setForm(servicio);
    setEditarId(servicio.id_servicio);
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este servicio?")) return;
    try {
      await axios.delete(`http://localhost:3000/servicios/${id}`);
      toast.success("✅ Servicio eliminado correctamente");
      fetchServicios();
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al eliminar servicio");
    }
  };

  return (
    <div className="admin-container card">
      <h2>Administrar Servicios</h2>

      <form onSubmit={handleSubmit} className="form">
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="precio" placeholder="Precio" type="number" step="0.01" value={form.precio} onChange={handleChange} required />
        <input name="duracion" placeholder="Duración (h)" type="number" value={form.duracion} onChange={handleChange} required />
        <input name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />
        <button type="submit">{editarId ? "Actualizar" : "Agregar"} Servicio</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Duración</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {servicios.map((s) => (
            <tr key={s.id_servicio}>
              <td>{s.nombre}</td>
              <td>${s.precio}</td>
              <td>{s.duracion} h</td>
              <td>{s.descripcion}</td>
              <td>
                <button onClick={() => handleEditar(s)}>Editar</button>
                <button onClick={() => handleEliminar(s.id_servicio)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
