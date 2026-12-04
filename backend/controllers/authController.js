const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
require('dotenv').config();

// Register
const register = async (req, res) => {
  const { nom, email, password, role } = req.body;

  try {
    // 1. Vérifier si l'utilisateur existe
    const userExists = await User.findByEmail(email);
    if (userExists) return res.status(400).json({ message: "Cet email existe déjà." });

    // 2. Hasher le mot de passe (bcrypt)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Créer l'utilisateur
    const newUser = await User.create(nom, email, hashedPassword, role || 'Commercial');

    res.status(201).json({ message: "Utilisateur créé avec succès", user: newUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Login
const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Vérifier l'utilisateur
    const user = await User.findByEmail(email);
    if (!user) return res.status(400).json({ message: "Identifiants invalides." });

    // 2. Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Identifiants invalides." });

    // 3. Générer le JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      token,
      user: { id: user.id, nom: user.nom, email: user.email, role: user.role }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  register,
  login
};