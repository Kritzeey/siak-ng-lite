import { Router } from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { CoursesController } from "../controllers/courses.controller";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";

const router = Router();
const coursesController = new CoursesController();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

router.get("/", authMiddleware, coursesController.list);
router.get("/:id", authMiddleware, coursesController.get);
router.post("/", authMiddleware, coursesController.create);
router.patch("/:id", authMiddleware, coursesController.update);
router.delete("/:id", authMiddleware, coursesController.delete);

export default router;
