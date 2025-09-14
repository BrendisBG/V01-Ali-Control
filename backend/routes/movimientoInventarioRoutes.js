import express from "express";
import MovimientoInventario from "../models/MovimientoInventario.js";
import MateriaPrima from "../models/MateriaPrima.js";

const router = express.Router();

// Registrar movimiento y actualizar stock
router.post("/", async (req, res) => {
  try {
    const { materiaPrima, tipo, cantidad, fecha } = req.body;
    // Validación de campos obligatorios
    if (!materiaPrima || !tipo || !cantidad || !fecha) {
      return res.status(400).json({ msg: "Todos los campos son obligatorios." });
    }
    const materia = await MateriaPrima.findById(materiaPrima);
    if (!materia) return res.status(404).json({ msg: "Materia prima no encontrada" });

    let nuevaCantidad = materia.cantidad;
    if (tipo === "entrada") {
      nuevaCantidad += Number(cantidad);
    } else if (tipo === "salida") {
      if (Number(cantidad) > materia.cantidad) {
        return res.status(400).json({ msg: `No hay suficiente stock para realizar la salida. Stock actual: ${materia.cantidad} ${materia.unidad}` });
      }
      nuevaCantidad -= Number(cantidad);
    } else if (tipo === "ajuste") {
      // Si el ajuste es negativo y deja el stock negativo, no permitir
      if (Number(cantidad) < 0 && Math.abs(Number(cantidad)) > materia.cantidad) {
        return res.status(400).json({ msg: `El ajuste no puede dejar el stock negativo. Stock actual: ${materia.cantidad} ${materia.unidad}` });
      }
      nuevaCantidad += Number(cantidad);
    }

    // Validación final para evitar negativos por cualquier motivo
    if (nuevaCantidad < 0) {
      return res.status(400).json({ msg: `El movimiento dejaría el stock negativo. Stock actual: ${materia.cantidad} ${materia.unidad}` });
    }

    // Guardar movimiento y actualizar stock
    const movimiento = new MovimientoInventario(req.body);
    await movimiento.save();
    materia.cantidad = nuevaCantidad;
    await materia.save();

    // Verificar alerta de stock bajo
    let alerta = null;
    if (materia.cantidad <= materia.stockMinimo) {
      alerta = `⚠️ Stock bajo para ${materia.nombre}: ${materia.cantidad} ${materia.unidad}`;
    }

    res.json({ movimiento, materia, alerta });
  } catch (error) {
    res.status(500).json({ msg: "Error al registrar movimiento", error });
  }
});

// Reporte filtrado por materia prima y/o fechas
router.get("/", async (req, res) => {
  try {
    const { materiaPrima, fechaInicio, fechaFin } = req.query;
    const filtro = {};
    if (materiaPrima) filtro.materiaPrima = materiaPrima;
    if (fechaInicio || fechaFin) {
      filtro.fecha = {};
      if (fechaInicio) filtro.fecha.$gte = new Date(fechaInicio);
      if (fechaFin) filtro.fecha.$lte = new Date(fechaFin + "T23:59:59.999Z");
    }
    const movimientos = await MovimientoInventario.find(filtro)
      .populate("materiaPrima", "nombre")
      .sort({ fecha: -1 });
    res.json(movimientos);
  } catch (error) {
    res.status(500).json({ msg: "Error al obtener movimientos", error });
  }
});

// Actualizar movimiento
router.put("/:id", async (req, res) => {
  try {
    const movimiento = await MovimientoInventario.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(movimiento);
  } catch (error) {
    res.status(500).json({ msg: "Error al actualizar movimiento", error });
  }
});

// Eliminar movimiento
router.delete("/:id", async (req, res) => {
  try {
    await MovimientoInventario.findByIdAndDelete(req.params.id);
    res.json({ msg: "Movimiento eliminado" });
  } catch (error) {
    res.status(500).json({ msg: "Error al eliminar movimiento", error });
  }
});

export default router;