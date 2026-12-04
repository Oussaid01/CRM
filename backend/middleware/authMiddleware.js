const jwt = require('jsonwebtoken');
require('dotenv').config();

// Vérifie si l'utilisateur est connecté (Token valide)
const protect = (req, res, next) => {
  const token = req.header('Authorization');

  if (!token) return res.status(401).json({ message: "Accès refusé. Token manquant." });

  try {
    // On enlève "Bearer " si présent
    const cleanToken = token.replace('Bearer ', '');
    const verified = jwt.verify(cleanToken, process.env.JWT_SECRET);
    req.user = verified; // Ajoute les infos user (id, role) à la requête
    next();
  } catch (err) {
    res.status(400).json({ message: "Token invalide." });
  }
};

module.exports = {
  protect
};