const pool = require('../config/db');

const User = {
  // Trouver un utilisateur par email
  findByEmail: async (email) => {
    const res = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return res.rows[0];
  },

  // Créer un utilisateur
  create: async (nom, email, hashedPassword, role) => {
    const res = await pool.query(
      'INSERT INTO users (nom, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, nom, email, role',
      [nom, email, hashedPassword, role]
    );
    return res.rows[0];
  }
};

module.exports = User;