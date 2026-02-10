import express from "express";
import authRouter from "./routes/authRoute.js";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import userRoute from "./routes/userRoute.js";
import cors from "cors";
import gigRoute from "./routes/gigRoute.js";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import errorHandler from "./middlewares/errorHandler.js";
dotenv.config();

// Swagger definition
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "API documentation using Swagger",
    },
    servers: [
      {
        url: `http://localhost:3000/api/v1`,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./routes/*.js"], // Path to your API docs
};

const swaggerDocs = swaggerJSDoc(swaggerOptions);

const app = express();
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));

app.use(cookieParser());
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

// todo : CORS hatalarini engellemek icin gereken ayarlamalari yap

mongoose
  .connect(process.env.DB_URL)
  .then(() => console.log("Database connection is successful!"))
  .catch((e) => console.log("Database connection is fail!", e));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRoute);
app.use("/api/v1/gigs", gigRoute);

// Hata yonetimi icin middleware
app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`App is running on ${process.env.PORT}`);
});
