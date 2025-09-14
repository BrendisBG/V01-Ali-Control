import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  tipo: { type: String, required: true },
  cantidad: { type: Number, required: true },
  precio: { type: Number, required: true },
  fechaIngreso: { type: Date, default: Date.now },
  fechaCaducidad: { type: Date, required: true },
  lote: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model("Product", productSchema);
