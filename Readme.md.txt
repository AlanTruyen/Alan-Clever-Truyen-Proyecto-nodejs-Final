# API REST de Productos - Proyecto Final Node.js

API REST desarrollada con **Node.js**, **Express**, **Cloud Firestore (Firebase)** y autenticación mediante **JSON Web Tokens (JWT)** para la gestión de un catálogo de productos.

## Tecnologías utilizadas

* **Node.js** (ES Modules)
* **Express** (Servidor web y enrutamiento)
* **Firebase / Cloud Firestore** (Base de datos NoSQL en la nube)
* **JSON Web Token (JWT)** (Autenticación y protección de rutas)
* **Dotenv** (Gestión de variables de entorno)
* **CORS** (Habilitación de peticiones cruzadas)

## Estructura del proyecto

```text
├── src/
│   ├── config/
│   │   └── firebase.js          # Configuración e inicialización de Firestore
│   ├── controllers/
│   │   ├── auth.controller.js   # Lógica de login y generación de token JWT
│   │   └── product.controller.js# Validaciones y respuestas HTTP de productos
│   ├── middlewares/
│   │   └── auth.middleware.js   # Verificación de Bearer Token en rutas protegidas
│   ├── models/
│   │   └── product.model.js     # Consultas CRUD a la colección "products" en Firestore
│   └── routes/
│       ├── auth.routes.js       # Endpoints de autenticación
│       └── product.routes.js    # Endpoints de productos
├── .env.example                 # Plantilla de variables de entorno requeridas
├── .gitignore
├── index.js                     # Punto de entrada del servidor Express
└── package.json