import jwt from "jsonwebtoken";

// POST /api/auth/login - Validar credenciales y devolver el token JWT
export const login = (req, res) => {
  const { email, password } = req.body;

  // Verificamos que envíen ambos datos
  if (!email || !password) {
    return res.status(400).json({ error: "Debes ingresar email y contraseña" });
  }

  // Comparamos contra las credenciales configuradas en el .env
  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: "Credenciales inválidas" });
  }

  // Firmamos el token con vencimiento de 1 hora
  const token = jwt.sign(
    { email, role: "admin" },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.status(200).json({
    message: "Inicio de sesión exitoso",
    token
  });
};