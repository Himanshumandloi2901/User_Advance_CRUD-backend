import swaggerJsDoc from "swagger-jsdoc";

export const swaggerSpec = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",

    info: {
      title: "User Backend API",
      version: "1.0.0",
      description: "Backend APIs using Express + TypeScript + MongoDB",
    },

    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },

  apis: ["./src/modules/**/*.ts"],
});