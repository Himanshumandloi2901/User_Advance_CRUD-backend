// src/server.ts
import dotenv from "dotenv";
import app from "./app";
import { connectDB } from "./config/db";

dotenv.config();

const start = async () => {
  await connectDB();
  app.listen(process.env.PORT, () => {
    console.log(" Server running at http://localhost:" + process.env.PORT);
  });
};

start();