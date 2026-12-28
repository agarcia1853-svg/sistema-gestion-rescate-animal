const express = require('express');
const router = express.Router();

const verificarToken = require('../middleware/authMiddleware');

const {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
} = require('../controllers/rescateController');

// Consultar todos los rescates
router.get('/', verificarToken, obtenerRescates);

// Consultar un rescate por ID
router.get('/:id', verificarToken, obtenerRescatePorId);

// Registrar un nuevo rescate
router.post('/', verificarToken, crearRescate);

// Actualizar un rescate
router.put('/:id', verificarToken, actualizarRescate);

// Eliminar un rescate
router.delete('/:id', verificarToken, eliminarRescate);

module.exports = router;
