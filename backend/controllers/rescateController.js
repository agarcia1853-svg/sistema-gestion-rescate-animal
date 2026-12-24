const mongoose = require('mongoose');
const Rescate = require('../models/Rescate');

// Obtener todos los rescates
const obtenerRescates = async (req, res) => {
    try {
        const rescates = await Rescate.find();
        res.status(200).json(rescates);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los rescates',
            error: error.message
        });
    }
};

// Obtener un rescate por su ID
const obtenerRescatePorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID proporcionado no es válido'
            });
        }

        const rescate = await Rescate.findById(id);

        if (!rescate) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json(rescate);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener el rescate',
            error: error.message
        });
    }
};

// Registrar un nuevo rescate
const crearRescate = async (req, res) => {
    try {
        const nuevoRescate = new Rescate(req.body);
        const rescateGuardado = await nuevoRescate.save();

        res.status(201).json({
            mensaje: 'Rescate registrado correctamente',
            rescate: rescateGuardado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al registrar el rescate',
            error: error.message
        });
    }
};

// Actualizar un rescate
const actualizarRescate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID proporcionado no es válido'
            });
        }

        const rescateActualizado = await Rescate.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!rescateActualizado) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate actualizado correctamente',
            rescate: rescateActualizado
        });
    } catch (error) {
        res.status(400).json({
            mensaje: 'Error al actualizar el rescate',
            error: error.message
        });
    }
};

// Eliminar un rescate
const eliminarRescate = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                mensaje: 'El ID proporcionado no es válido'
            });
        }

        const rescateEliminado = await Rescate.findByIdAndDelete(id);

        if (!rescateEliminado) {
            return res.status(404).json({
                mensaje: 'Rescate no encontrado'
            });
        }

        res.status(200).json({
            mensaje: 'Rescate eliminado correctamente',
            rescate: rescateEliminado
        });
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el rescate',
            error: error.message
        });
    }
};

module.exports = {
    obtenerRescates,
    obtenerRescatePorId,
    crearRescate,
    actualizarRescate,
    eliminarRescate
};
