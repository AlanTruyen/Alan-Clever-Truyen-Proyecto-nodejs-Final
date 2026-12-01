// Importamos las dependencias principales
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Importamos las rutas de productos y autenticación
import productRoutes from "./src/routes/product.routes.js";
import authRoutes from "./src/routes/auth.routes.js";

// Cargamos las variables de entorno del archivo .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Ruta inicial de bienvenida
app.get("/", (req, res) => {
  res.json({ message: "API de Productos funcionando correctamente" });
});

// Rutas principales de la API
app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);

// Manejo de rutas no encontradas (Error 404)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada" });
});

// Iniciamos el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});