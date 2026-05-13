import express from "express";

import swaggerUi from "swagger-ui-express";

import { swaggerSpec } from "./config/swagger";

import authRoutes from "./modules/auth/auth.routes";

import userRoutes from "./modules/user/user.routes";

const app = express();

app.use(express.json());


// SWAGGER
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);


// ROUTES
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

export default app;