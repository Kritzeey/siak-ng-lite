import { Router } from "express";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/rbac.middleware";
import { CoursesController } from "../controllers/courses.controller";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import { Role } from "@siak/shared-types";

const router = Router();
const coursesController = new CoursesController();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

router.get("/", authMiddleware, coursesController.list);
router.get(
  "/enrollments/me",
  authMiddleware,
  requireRole(Role.STUDENT),
  coursesController.myEnrollments,
);
router.get("/:id", authMiddleware, coursesController.get);
router.post(
  "/:id/enroll",
  authMiddleware,
  requireRole(Role.STUDENT),
  coursesController.enroll,
);
router.delete(
  "/:id/enroll",
  authMiddleware,
  requireRole(Role.STUDENT),
  coursesController.drop,
);
router.get(
  "/:id/enrollments",
  authMiddleware,
  requireRole(Role.LECTURER),
  coursesController.courseEnrollments,
);
router.post(
  "/",
  authMiddleware,
  requireRole(Role.LECTURER),
  coursesController.create,
);
router.patch(
  "/:id",
  authMiddleware,
  requireRole(Role.LECTURER),
  coursesController.update,
);
router.delete(
  "/:id",
  authMiddleware,
  requireRole(Role.LECTURER),
  coursesController.delete,
);

export default router;
