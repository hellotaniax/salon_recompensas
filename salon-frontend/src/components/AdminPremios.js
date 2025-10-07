import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export default function AdminPremios() {
  const [premios, setPremios] = useState([]);
  const [form, setForm] = useState({ nombre: "", descripcion: "", puntos_requeridos: "", tipo: "", valor: "" });
  const [editarId, setEditarId] = useState(null);

  useEffect(() => {
    fetchPremios();
  }, []);

  const fetchPremios = async () => {
    try {
      const res = await axios.get("http://localhost:3000/premios");
      setPremios(res.data);
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al cargar los premios");
    }
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editarId) {
        await axios.put(`http://localhost:3000/premios/${editarId}`, form);
        toast.success("✅ Premio actualizado correctamente");
      } else {
        await axios.post("http://localhost:3000/premios", form);
        toast.success("✅ Premio creado correctamente");
      }
      setForm({ nombre: "", descripcion: "", puntos_requeridos: "", tipo: "", valor: "" });
      setEditarId(null);
      fetchPremios();
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al guardar premio");
    }
  };

  const handleEditar = (premio) => {
    setForm(premio);
    setEditarId(premio.id_premio);
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este premio?")) return;
    try {
      await axios.delete(`http://localhost:3000/premios/${id}`);
      toast.success("✅ Premio eliminado correctamente");
      fetchPremios();
    } catch (err) {
      console.error(err);
      toast.error("❌ Error al eliminar premio");
    }
  };

  return (
    <div className="admin-container card">
      <h2>Administrar Premios</h2>

      <form onSubmit={handleSubmit} className="form">
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} required />
        <input name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />
        <input name="puntos_requeridos" placeholder="Puntos Requeridos" type="number" value={form.puntos_requeridos} onChange={handleChange} required />
        <input name="tipo" placeholder="Tipo" value={form.tipo} onChange={handleChange} />
        <input name="valor" placeholder="Valor" type="number" step="0.01" value={form.valor} onChange={handleChange} />
        <button type="submit">{editarId ? "Actualizar" : "Agregar"} Premio</button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Puntos</th>
            <th>Tipo</th>
            <th>Valor</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {premios.map(p => (
            <tr key={p.id_premio}>
              <td>{p.nombre}</td>
              <td>{p.descripcion}</td>
              <td>{p.puntos_requeridos}</td>
              <td>{p.tipo}</td>
              <td>{p.valor}</td>
              <td>
                <button onClick={() => handleEditar(p)}>Editar</button>
                <button onClick={() => handleEliminar(p.id_premio)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
