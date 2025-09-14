import mongoose from "mongoose";

const MovimientoInventarioSchema = new mongoose.Schema({
  materiaPrima: { type: mongoose.Schema.Types.ObjectId, ref: "MateriaPrima", required: true },
  tipo: { type: String, enum: ["entrada", "salida", "ajuste"], required: true },
  cantidad: { type: Number, required: true },
  descripcion: { type: String },
  fecha: { type: Date, default: Date.now } // Guarda la fecha y hora actual del servidor
});

const MovimientoInventario = mongoose.model("MovimientoInventario", MovimientoInventarioSchema);
export default MovimientoInventario;