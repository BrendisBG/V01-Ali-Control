import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  apellido: { type: String, required: true },
  cedula: { type: String, required: true, unique: true },
  correo: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ["admin", "usuario"], default: "usuario" },
  activo: { type: Boolean, default: false },
  activationToken: { type: String },
}, { timestamps: true });

export default mongoose.model("User", userSchema);
