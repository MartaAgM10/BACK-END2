import dotenv from "dotenv";
dotenv.config();
import passport from "passport";
import express from "express";
import { initializePassport } from "./config/passport.js";
import { connectDB } from "./config/db.js";
import sessionsRouter from "./routes/sessions.router.js";
import productsRouter from "./routes/products.router.js";

const app = express();
app.use(express.json());
app.use("/api/products", productsRouter);

// Conexion a la bd
connectDB();

//Passport
initializePassport();
app.use(passport.initialize());
//Rutas
app.use("/api/sessions", sessionsRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
