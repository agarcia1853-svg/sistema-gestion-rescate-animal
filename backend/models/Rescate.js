const mongoose = require('mongoose');

const rescateSchema = new mongoose.Schema({
    titulo: {
        type: String,
        required: true,
        trim: true
    },
    descripcion: {
        type: String,
        required: true,
        trim: true
    },
    categoria: {
        type: String,
        required: true,
        enum: ['Perro', 'Gato', 'Silvestre']
    },
    urgencia: {
        type: String,
        required: true,
        enum: ['Alta', 'Media', 'Baja']
    },
    estado: {
        type: String,
        required: true,
        enum: ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'],
        default: 'Rescatado'
    },
    fecha: {
        type: Date,
        default: Date.now
    },
    ubicacion: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Rescate', rescateSchema);
