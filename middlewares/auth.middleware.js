import jwt from "jsonwebtoken";

export const VerificarToken = (req, res, next) => {
    const token = req.header("Authorization");

    if (!token) {
        return res.status(401).json({
            mensaje: "Acceso denegado. Token requerido."
        });
    }

    try {
        const tokenLimpio = token.replace("Bearer ", "");
        const decoded = jwt.verify(tokenLimpio, process.env.JWT_SECRET);

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido."
        });
    }
};

export const soloAdmin = (req, res, next) => {
    if (req.user && req.user.rol === "admin") {
        return next();
    }

    return res.status(403).json({
        mensaje: "Acceso denegado. Solo administradores."
    });
};