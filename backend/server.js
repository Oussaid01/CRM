const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json()); 

const authRoutes = require('./routes/authRoutes');

const { protect } = require('./middleware/authMiddleware');
const { authorize } = require('./middleware/roleMiddleware');

app.use('/api/auth', authRoutes);

// --- Route de test protégée ---
app.get('/api/admin-dashboard', protect, authorize(['Admin']), (req, res) => {
  res.json({ 
    message: "Bienvenue Admin",
    user: req.user 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});