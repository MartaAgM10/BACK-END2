import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/PRE-ENTREGA-MartaAg");
    console.log("Base de datos conectada correctamente");
  } catch (error) {
    console.log("Error al conectar la base de datos:", error);
    process.exit(1);
  }
};
