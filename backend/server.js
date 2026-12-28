const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/database');
const rescateRoutes = require('./routes/rescateRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/rescates', rescateRoutes);
app.use('/auth', authRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: 'API del Sistema de Gestión de Rescate Animal',
        estado: 'Servidor funcionando correctamente'
    });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;

// Iniciar servidor después de conectar con MongoDB
const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    });
};

startServer();


