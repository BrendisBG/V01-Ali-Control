import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import sendEmail from "../utils/sendEmail.js";

export const register = async (req, res) => {
  try {
    const { nombre, apellido, cedula, correo, password } = req.body;

    const existeCorreo = await User.findOne({ correo });
    if (existeCorreo) return res.status(400).json({ msg: "El correo ya está registrado" });

    const existeCedula = await User.findOne({ cedula });
    if (existeCedula) return res.status(400).json({ msg: "La cédula ya está registrada" });

    const hashed = await bcrypt.hash(password, 10);

    // Genera token de activación
    const activationToken = jwt.sign({ correo }, process.env.JWT_SECRET, { expiresIn: "1d" });

    const user = new User({
      nombre,
      apellido,
      cedula,
      correo,
      password: hashed,
      activo: false,
      activationToken,
    });
    await user.save();

    // Enlace de activación
    const activationLink = `http://localhost:5001/api/auth/activate/${activationToken}`;

    await sendEmail(
      correo,
      "Bienvenido a Ali-Control 🚀",
      `Hola ${nombre}, tu cuenta fue creada.<br>
      Haz clic en el siguiente enlace para activar tu cuenta:<br>
      <a href="${activationLink}">${activationLink}</a>`
    );

    res.json({ msg: "Usuario registrado con éxito. Revisa tu correo para activar tu cuenta." });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "Error en el servidor", error });
  }
};

export const login = async (req, res) => {
  try {
    const { correo, password } = req.body;

    const user = await User.findOne({ correo });
    if (!user) return res.status(400).json({ msg: "Usuario no encontrado" });

    const valido = await bcrypt.compare(password, user.password);
    if (!valido) return res.status(400).json({ msg: "Contraseña incorrecta" });

    const token = jwt.sign({ id: user._id, rol: user.rol }, process.env.JWT_SECRET, { expiresIn: "2h" });

    res.json({ msg: "Login exitoso", token, user: { id: user._id, nombre: user.nombre, correo: user.correo } });
  } catch (error) {
    res.status(500).json({ msg: "Error en el servidor", error });
  }
};

export const activateAccount = async (req, res) => {
  try {
    const { token } = req.params;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ correo: decoded.correo, activationToken: token });
    if (!user) return res.status(400).json({ msg: "Token inválido o usuario no encontrado" });

    user.activo = true;
    user.activationToken = undefined;
    await user.save();

    res.json({ msg: "Cuenta activada correctamente. Ya puedes iniciar sesión." });
  } catch (error) {
    res.status(400).json({ msg: "Token inválido o expirado" });
  }
};
