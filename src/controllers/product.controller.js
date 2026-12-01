// Importamos las funciones del modelo que hablan con Firestore
import {
  getAllProducts,
  getProductById,
  createProduct,
  deleteProduct
} from "../models/product.model.js";

// 1. GET /api/products - Traer todos los productos
export const getProducts = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los productos", detalle: error.message });
  }
};

// 2. GET /api/products/:id - Traer un producto por su ID
export const getProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await getProductById(id);

    // Si el modelo devuelve null, es porque ese ID no existe en Firestore
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: "Error al buscar el producto", detalle: error.message });
  }
};

// 3. POST /api/products - Crear un producto nuevo
export const postProduct = async (req, res) => {
  try {
    const { title, price, category } = req.body;

    // Validamos que vengan los campos obligatorios y que el precio sea válido
    if (!title || typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "El título (title) es obligatorio" });
    }

    if (price === undefined || Number.isNaN(Number(price)) || Number(price) <= 0) {
      return res.status(400).json({ error: "El precio (price) debe ser un número mayor a 0" });
    }

    if (!category || typeof category !== "string" || category.trim() === "") {
      return res.status(400).json({ error: "La categoría (category) es obligatoria" });
    }

    // Armamos el objeto limpio y lo mandamos a guardar a Firestore
    const newProduct = await createProduct({
      title: title.trim(),
      price: Number(price),
      category: category.trim()
    });

    res.status(201).json({
      message: "Producto creado exitosamente",
      product: newProduct
    });
  } catch (error) {
    res.status(500).json({ error: "Error al crear el producto", detalle: error.message });
  }
};

// 4. DELETE /api/products/:id - Eliminar un producto
export const deleteProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({ error: "No se encontró el producto a eliminar" });
    }

    res.status(200).json({
      message: "Producto eliminado correctamente",
      product: deleted
    });
  } catch (error) {
    res.status(500).json({ error: "Error al eliminar el producto", detalle: error.message });
  }
};