import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import { CoursesController } from "../controllers/courses.controller";

const router = Router();
const coursesController = new CoursesController();

router.get("/", authMiddleware, coursesController.list);
router.get("/:id", authMiddleware, coursesController.get);
router.post("/", authMiddleware, coursesController.create);
router.patch("/:id", authMiddleware, coursesController.update);
router.delete("/:id", authMiddleware, coursesController.delete);

export default router;
