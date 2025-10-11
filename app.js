// app.js
const express = require('express');
const pool = require('./db');
const app = express();
const cors = require('cors');
app.use(cors());

app.use(express.json()); // Para leer JSON en requests

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});



app.post('/clientes', async (req, res) => {
    const { cedula, nombre, telefono, correo } = req.body;
    try {
        const result = await pool.query(
            `INSERT INTO Clientes (cedula, nombre, telefono, correo)
             VALUES ($1, $2, $3, $4) RETURNING *`,
            [cedula, nombre, telefono, correo]
        );
        res.json({ mensaje: 'Cliente registrado', cliente: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al registrar cliente' });
    }
});


app.post("/visitas", async (req, res) => {
  const { cliente_cedula, servicio_id } = req.body;
  try {
    // Verifica si ya existe una visita el mismo día para el mismo cliente y servicio
    const existing = await pool.query(
      "SELECT * FROM Visitas WHERE cliente_cedula=$1 AND servicio_id=$2 AND fecha_visita= CURRENT_DATE",
      [cliente_cedula, servicio_id]
    );
    if (existing.rows.length > 0) {
      return res.status(400).json({ mensaje: "Esta visita ya fue registrada hoy." });
    }

    await pool.query(
      "INSERT INTO Visitas (cliente_cedula, servicio_id) VALUES ($1,$2)",
      [cliente_cedula, servicio_id]
    );

    res.json({ mensaje: "Visita registrada correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al registrar visita" });
  }
});


app.get('/clientes/:cedula/puntos', async (req, res) => {
    const cedula = req.params.cedula;
    try {
        const result = await pool.query(
            `SELECT nombre, puntos_acumulados FROM Clientes WHERE cedula = $1`,
            [cedula]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al consultar puntos' });
    }
});


app.post('/clientes/:cedula/canjear/:premio_id', async (req, res) => {
    const { cedula, premio_id } = req.params;
    try {
        const result = await pool.query(
            `SELECT canjear_premio($1, $2) AS resultado`,
            [cedula, premio_id]
        );
        res.json({ mensaje: result.rows[0].resultado });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al canjear premio' });
    }
});

app.get('/clientes/:cedula/historial', async (req, res) => {
    const cedula = req.params.cedula;
    try {
        const result = await pool.query(
            `SELECT v.id_visita, v.fecha_visita, s.nombre AS servicio, s.precio
             FROM Visitas v
             JOIN Servicios s ON v.servicio_id = s.id_servicio
             WHERE v.cliente_cedula = $1
             ORDER BY v.fecha_visita`,
            [cedula]
        );
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error al consultar historial' });
    }
});

app.get("/premios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Premios");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener premios" });
  }
});

app.get("/servicios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Servicios");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener servicios" });
  }
});

// Crear un servicio
app.post("/servicios", async (req, res) => {
  const { nombre, precio, duracion, descripcion } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Servicios (nombre, precio, duracion, descripcion) VALUES ($1,$2,$3,$4) RETURNING *",
      [nombre, precio, duracion, descripcion]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear servicio" });
  }
});

// Actualizar un servicio
app.put("/servicios/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, precio, duracion, descripcion } = req.body;
  try {
    const result = await pool.query(
      "UPDATE Servicios SET nombre=$1, precio=$2, duracion=$3, descripcion=$4 WHERE id_servicio=$5 RETURNING *",
      [nombre, precio, duracion, descripcion, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar servicio" });
  }
});

// Eliminar un servicio
app.delete("/servicios/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM Servicios WHERE id_servicio=$1", [id]);
    res.json({ mensaje: "Servicio eliminado correctamente" });
  } catch (err) {
    console.error(err);

    // Detectar si el error es por clave foránea
    if (err.code === "23503") { // código de violación de FK en PostgreSQL
      res.status(400).json({
        error: "No se puede eliminar este servicio porque hay visitas registradas con él."
      });
    } else {
      res.status(500).json({ error: "Error al eliminar servicio" });
    }
  }
});



// Crear un premio
app.post("/premios", async (req, res) => {
  const { nombre, descripcion, puntos_requeridos, tipo, valor } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO Premios (nombre, descripcion, puntos_requeridos, tipo, valor) VALUES ($1,$2,$3,$4,$5) RETURNING *",
      [nombre, descripcion, puntos_requeridos, tipo, valor]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al crear premio" });
  }
});

// Actualizar un premio
app.put("/premios/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, descripcion, puntos_requeridos, tipo, valor } = req.body;
  try {
    const result = await pool.query(
      "UPDATE Premios SET nombre=$1, descripcion=$2, puntos_requeridos=$3, tipo=$4, valor=$5 WHERE id_premio=$6 RETURNING *",
      [nombre, descripcion, puntos_requeridos, tipo, valor, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al actualizar premio" });
  }
});

// Eliminar un premio
app.delete("/premios/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM Premios WHERE id_premio=$1", [id]);
    res.json({ mensaje: "Premio eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al eliminar premio" });
  }
});

//Obtener todos los clientes
app.get("/clientes", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM Clientes ORDER BY nombre");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al obtener clientes" });
  }
});

//Eliminar cliente
app.delete("/clientes/:cedula", async (req, res) => {
  const { cedula } = req.params;
  try {
    await pool.query("DELETE FROM Clientes WHERE cedula=$1", [cedula]);
    res.json({ mensaje: "Cliente eliminado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Error al eliminar cliente" });
  }
});

// Login por cédula
app.get('/login/:cedula', async (req, res) => {
    const cedula = req.params.cedula;
    try {
        // Verificar si es admin
        const adminCheck = await pool.query(
            "SELECT * FROM Admins WHERE cedula = $1",
            [cedula]
        );
        if (adminCheck.rows.length > 0) {
            return res.json({ rol: "admin", cedula });
        }

        // Verificar si es cliente
        const clienteCheck = await pool.query(
            "SELECT * FROM Clientes WHERE cedula = $1",
            [cedula]
        );
        if (clienteCheck.rows.length > 0) {
            return res.json({ rol: "cliente", cedula });
        }

        // Usuario no encontrado
        res.status(404).json({ error: "Usuario no encontrado" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error en login" });
    }
});


