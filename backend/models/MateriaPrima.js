import mongoose from "mongoose";

const materiaPrimaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  categoria: { type: String },
  cantidad: { type: Number, required: true },
  unidad: { type: String, required: true },
  stockMinimo: { type: Number, default: 0 },
  proveedor: { type: String },
  precioUnitario: { type: Number, required: true },
  fechaActualizacion: { type: Date, default: Date.now }
}, { timestamps: true });

// Método para formatear el precio unitario en la respuesta (COP)
materiaPrimaSchema.methods.toJSON = function() {
  const obj = this.toObject();
  obj.precioUnitario = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 2
  }).format(obj.precioUnitario);
  return obj;
};

export default mongoose.model("MateriaPrima", materiaPrimaSchema);