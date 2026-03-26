import { Router } from "express";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";
import UserDTO from "../dto/userDTO.js";
import { authorization } from "../middlewares/auth.js";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import { createHash, isValidPassword } from "../utils/hash.js";
import bcrypt from "bcrypt";

const router = Router();

// REGISTER
router.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.send({ status: "success", message: "Usuario creado" });
  },
);

// LOGIN
router.post("/login", (req, res, next) => {
  passport.authenticate("login", { session: false }, (err, user) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).send("Usuario o contraseña incorrectos");
    }
    const token = generateToken(user);

    res.send({
      status: "success",
      token,
    });
  })(req, res, next);
});

// CURRENT
router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    const user = new UserDTO(req.user);
    res.send({
      status: "success",
      user,
    });
  },
);
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.send({ error: "Usuario no encontrado" });
  }

  const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  // Simulación de envío de mail
  console.log(`🔐 Link de recuperación:
http://localhost:3000/reset-password?token=${token}`);

  res.send({
    status: "success",
    message: "Link de recuperación enviado (ver consola)",
  });
});
router.post("/reset-password", async (req, res) => {
  const { token, newPassword } = req.body;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findOne({ email: decoded.email });
    if (!user) {
      return res.send({ error: "Usuario no encontrado" });
    }

    // Evitar misma contraseña
    if (bcrypt.compareSync(newPassword, user.password)) {
      return res.send({
        error: "No puede usar la misma contraseña anterior",
      });
    }

    user.password = createHash(newPassword);
    await user.save();

    res.send({
      status: "success",
      message: "Contraseña actualizada correctamente",
    });
  } catch (error) {
    res.send({
      error: "Token inválido o expirado",
    });
  }
});
router.get(
  "/admin-test",
  passport.authenticate("jwt", { session: false }),
  authorization("admin"),
  (req, res) => {
    res.send("Sos admin");
  },
);
export default router;
