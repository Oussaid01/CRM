const pool = require('../config/db');

const createTables = async () => {
  const queryText = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      nom VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) CHECK (role IN ('Admin', 'Commercial')) DEFAULT 'Commercial',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;
  
  try {
    await pool.query(queryText);
    console.log("Table 'users' créée avec succès.");
  } catch (err) {
    console.error("Erreur lors de la création de la table:", err);
  }
};

createTables();