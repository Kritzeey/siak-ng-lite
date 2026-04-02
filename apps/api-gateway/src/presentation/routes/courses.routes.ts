import { Router } from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/rbac.middleware";
import { CoursesController } from "../controllers/courses.controller";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import type { Role } from "../../application/ports/token-generator.interface";

const router = Router();
const coursesController = new CoursesController();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

router.get("/", authMiddleware, coursesController.list);
router.get("/:id", authMiddleware, coursesController.get);
router.post(
  "/",
  authMiddleware,
  requireRole("LECTURER" as Role),
  coursesController.create,
);
router.patch(
  "/:id",
  authMiddleware,
  requireRole("LECTURER" as Role),
  coursesController.update,
);
router.delete(
  "/:id",
  authMiddleware,
  requireRole("LECTURER" as Role),
  coursesController.delete,
);

export default router;
