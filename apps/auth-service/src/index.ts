import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env";
import { errorMiddleware } from "./presentation/middlewares/error.middleware";
import authRoutes from "./presentation/routes/auth.routes";

const app = express();

app.use(cors({ origin: true, credentials: true }));

app.use(express.json());

app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.send("Hello World - Auth Service");
});

app.use("/auth", authRoutes);

app.use(errorMiddleware);

app.listen(env.PORT, () => {
  console.log(`🔒 Auth service running on http://localhost:${env.PORT}`);
});
