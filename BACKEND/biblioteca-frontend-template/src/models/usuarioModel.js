const { getConnection } = require('../../../db/connection');

const Usuario = {
  getAll: async () => {
    const pool = await getConnection();
    const [rows] = await pool.query('SELECT * FROM Usuarios');
    return rows;
  },

  getById: async (id) => {
    const pool = await getConnection();
    const [rows] = await pool.query('SELECT * FROM Usuarios WHERE id = ?', [id]);
    return rows[0];
  },

  create: async (data) => {
    const pool = await getConnection();
    await pool.query(
      'INSERT INTO Usuarios (nombre, email, edad) VALUES (?, ?, ?)',
      [data.nombre, data.email, data.edad]
    );
  },

  update: async (id, data) => {
    const pool = await getConnection();
    await pool.query(
      'UPDATE Usuarios SET nombre = ?, email = ?, edad = ? WHERE id = ?',
      [data.nombre, data.email, data.edad, id]
    );
  },

  delete: async (id) => {
    const pool = await getConnection();
    await pool.query('DELETE FROM Usuarios WHERE id = ?', [id]);
  }
};

module.exports = Usuario;
