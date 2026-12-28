const mongoose = require('mongoose');

const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    correo: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: 8
    },
    rol: {
        type: String,
        enum: ['usuario', 'administrador'],
        default: 'usuario'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Usuario', usuarioSchema);
