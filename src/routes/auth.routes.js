import { Router } from "express";
import { login } from "../controllers/auth.controller.js";

const router = Router();

// Ruta para iniciar sesión y obtener el token
router.post("/login", login);

export default router;