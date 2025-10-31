import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { MongoMemoryServer } from "mongodb-memory-server";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import swipeRoutes from "./routes/swipeRoutes.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/swipes", swipeRoutes);

const startMongoMemory = async () => {
  try {
    const mongoServer = await MongoMemoryServer.create();
    const uri = mongoServer.getUri();

    await mongoose.connect(uri);
    console.log("📦 MongoDB em memória conectado com sucesso!");
  } catch (err) {
    console.error("❌ Erro ao conectar MongoDB:", err);
  }
};

startMongoMemory();

export default app;
