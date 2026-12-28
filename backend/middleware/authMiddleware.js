const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    try {
        // Obtener el token del encabezado Authorization
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'Acceso denegado. Debes iniciar sesión.'
            });
        }

        const token = authHeader.split(' ')[1];

        // Verificar la validez del token
        const usuarioVerificado = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Guardar los datos del usuario en la solicitud
        req.usuario = usuarioVerificado;

        next();

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado.'
        });
    }
};

module.exports = verificarToken;
