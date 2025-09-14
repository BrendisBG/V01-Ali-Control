import express from "express";
import MateriaPrima from "../models/MateriaPrima.js";

const router = express.Router();

// Crear materia prima
router.post("/", async (req, res) => {
  try {
    const materia = new MateriaPrima(req.body);
    await materia.save();
    res.json({ msg: "Materia prima registrada", materia });
  } catch (error) {
    res.status(500).json({ msg: "Error al registrar materia prima", error });
  }
});

// Listar todas las materias primas
router.get("/", async (req, res) => {
  const materias = await MateriaPrima.find();
  res.json(materias);
});

// Listar materias primas con stock bajo
router.get("/stock-bajo", async (req, res) => {
  try {
    const bajas = await MateriaPrima.find({ $expr: { $lte: ["$cantidad", "$stockMinimo"] } });
    res.json(bajas);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener alertas de stock bajo", error });
  }
});

// Actualizar materia prima
router.put("/:id", async (req, res) => {
  try {
    const materia = await MateriaPrima.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(materia);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar", error });
  }
});

// Eliminar materia prima
router.delete("/:id", async (req, res) => {
  try {
    await MateriaPrima.findByIdAndDelete(req.params.id);
    res.json({ msg: "Eliminado" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar", error });
  }
});

export default router;