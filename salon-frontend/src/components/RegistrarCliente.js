import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify"; // 👈 importamos Toastify

export default function RegistrarCliente() {
  const API_URL = "http://localhost:3000";
  const [form, setForm] = useState({
    cedula: "",
    nombre: "",
    telefono: "",
    correo: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${API_URL}/clientes`, form);
      toast.success(res.data.mensaje || "Cliente registrado con éxito 🎉");
      
      // Limpiar formulario
      setForm({ cedula: "", nombre: "", telefono: "", correo: "" });
    } catch (err) {
      toast.error("❌ Error al registrar cliente. Verifica los datos.");
      console.error(err);
    }
  };

  return (
    <div className="admin-container">
      <h2>Registrar Cliente</h2>
      <form onSubmit={handleSubmit} className="form">
        <input
          name="cedula"
          placeholder="Cédula"
          value={form.cedula}
          onChange={handleChange}
          required
        />
        <input
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
          required
        />
        <input
          name="telefono"
          placeholder="Teléfono"
          value={form.telefono}
          onChange={handleChange}
          required
        />
        <input
          name="correo"
          placeholder="Correo"
          type="email"
          value={form.correo}
          onChange={handleChange}
          required
        />
        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}
