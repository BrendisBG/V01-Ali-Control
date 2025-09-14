// server.js
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import materiaPrimaRoutes from "./routes/materiaPrimaRoutes.js";
import movimientoInventarioRoutes from "./routes/movimientoInventarioRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

// Inicializar variables de entorno
dotenv.config();

// Conectar a la base de datos
connectDB();

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json()); // Permite recibir JSON en el body

// Rutas principales
app.use("/api/auth", authRoutes);     // Login, registro, etc.
app.use("/api/users", userRoutes);    // Gestión de usuarios
app.use("/api/products", productRoutes); // Gestión de productos
app.use("/api/materias", materiaPrimaRoutes); // Gestión de materias primas
app.use("/api/movimientos", movimientoInventarioRoutes); // Gestión de movimientos de inventario

app.post("/prueba", (req, res) => {
  res.json({ msg: "Ruta de prueba funcionando" });
});

// Middleware de manejo de errores
app.use(errorHandler);

// Definir puerto
const PORT = process.env.PORT || 5001;

// Levantar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
});

