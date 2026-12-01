import jwt from "jsonwebtoken";

// Middleware para verificar que la petición traiga un Bearer Token válido
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Revisamos que exista la cabecera y arranque con "Bearer "
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Acceso denegado. Token no proporcionado" });
  }

  // Separamos "Bearer" del código del token
  const token = authHeader.split(" ")[1];

  try {
    // Verificamos si el token es válido y no está vencido
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next(); // Todo bien, dejamos pasar al controlador
  } catch (error) {
    return res.status(403).json({ error: "Token inválido o expirado" });
  }
};