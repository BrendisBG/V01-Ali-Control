import express from "express";
import { register, login, activateAccount } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/activate/:token", activateAccount); // <-- nueva ruta

export default router;
