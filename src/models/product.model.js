// Importamos la conexión a Firestore y los métodos para manejar documentos
import { db } from "../config/firebase.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
  addDoc,
  deleteDoc
} from "firebase/firestore";

// Referencia a la colección "products" que creamos en Firebase
const productsCollection = collection(db, "products");

// 1. Obtener todos los productos
export const getAllProducts = async () => {
  const snapshot = await getDocs(productsCollection);
  // Recorremos los documentos y armamos cada objeto con su ID y sus datos
  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data()
  }));
};

// 2. Obtener un producto por su ID
export const getProductById = async (id) => {
  const docRef = doc(db, "products", id);
  const docSnap = await getDoc(docRef);

  // Si no existe el documento, devolvemos null
  if (!docSnap.exists()) {
    return null;
  }

  return {
    id: docSnap.id,
    ...docSnap.data()
  };
};

// 3. Crear un producto nuevo
export const createProduct = async (productData) => {
  const docRef = await addDoc(productsCollection, productData);
  return {
    id: docRef.id,
    ...productData
  };
};

// 4. Eliminar un producto por su ID
export const deleteProduct = async (id) => {
  const docRef = doc(db, "products", id);
  const docSnap = await getDoc(docRef);

  // Verificamos si existe antes de borrarlo
  if (!docSnap.exists()) {
    return null;
  }

  await deleteDoc(docRef);
  return {
    id: docSnap.id,
    ...docSnap.data()
  };
};