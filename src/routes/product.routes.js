import { Router } from "express";
import {
  getProducts,
  getProduct,
  postProduct,
  deleteProductController
} from "../controllers/product.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = Router();

// Rutas públicas (cualquiera puede consultar productos)
router.get("/", getProducts);
router.get("/:id", getProduct);

// Rutas protegidas (requieren enviar el token JWT en Authorization)
router.post("/", verifyToken, postProduct);
router.delete("/:id", verifyToken, deleteProductController);

export default router;