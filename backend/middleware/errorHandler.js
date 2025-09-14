export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({
    msg: "Error en el servidor",
    error: err.message
  });
};
