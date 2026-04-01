import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env";
import { errorMiddleware } from "./presentation/middlewares/error.middleware";
import courseRoutes from "./presentation/routes/course.routes";

const app = express();

app.use(cors({ origin: true, credentials: true }));

app.use(express.json());

app.use(morgan("dev"));

app.get("/", (_req, res) => {
  res.send("Hello World - Courses Service");
});

app.use("/courses", courseRoutes);

app.use(errorMiddleware);

app.listen(env.PORT, () => {
  console.log(`🔒 Courses service running on http://localhost:${env.PORT}`);
});
