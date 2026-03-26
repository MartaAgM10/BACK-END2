import { Router } from "express";
import passport from "passport";
import ProductRepository from "../repositories/productRepository.js";
import { authorization } from "../middlewares/auth.js";

const router = Router();
const productRepository = new ProductRepository();

// Obtenemos todos los productos
router.get("/", async (req, res) => {
  const products = await productRepository.getAll();
  res.send(products);
});

// Obtenemos producto por ID
router.get("/:pid", async (req, res) => {
  const { pid } = req.params;
  const product = await productRepository.getById(pid);
  res.send(product);
});

// Crear producto (solo admin)
router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  authorization("admin"),
  async (req, res) => {
    const newProduct = await productRepository.create(req.body);
    res.send(newProduct);
  },
);

// Actualizar producto (solo admin)
router.put(
  "/:pid",
  passport.authenticate("jwt", { session: false }),
  authorization("admin"),
  async (req, res) => {
    const { pid } = req.params;
    const updated = await productRepository.update(pid, req.body);
    res.send(updated);
  },
);

// Eliminar producto (solo admin)
router.delete(
  "/:pid",
  passport.authenticate("jwt", { session: false }),
  authorization("admin"),
  async (req, res) => {
    const { pid } = req.params;
    const deleted = await productRepository.delete(pid);
    res.send(deleted);
  },
);

export default router;
