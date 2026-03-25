import { Router } from "express";
import passport from "passport";
import { generateToken } from "../utils/jwt.js";
import UserDTO from "../dto/userDTO.js";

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
    res.send({
      status: "success",
      user: req.user,
    });
  },
);

export default router;
