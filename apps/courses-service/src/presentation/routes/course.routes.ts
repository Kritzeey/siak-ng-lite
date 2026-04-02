import { Router } from "express";
import { DrizzleCourseRepository } from "../../infrastructure/repositories/drizzle-course.repository";
import { CourseController } from "../controllers/course.controller";
import { CreateCourse } from "../../application/use-cases/create-course";
import { GetCourse } from "../../application/use-cases/get-course";
import { ListCourses } from "../../application/use-cases/list-courses";
import { UpdateCourse } from "../../application/use-cases/update-course";
import { DeleteCourse } from "../../application/use-cases/delete-course";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { requireRole } from "../middlewares/rbac.middleware";
import { validateUUID } from "../middlewares/validate.middleware";
import { Role } from "../../domain/entities/course.entity";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";

const router = Router();

const courseRepository = new DrizzleCourseRepository();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

const createCourseUseCase = new CreateCourse(courseRepository);
const getCourseUseCase = new GetCourse(courseRepository);
const listCoursesUseCase = new ListCourses(courseRepository);
const updateCourseUseCase = new UpdateCourse(courseRepository);
const deleteCourseUseCase = new DeleteCourse(courseRepository);

const courseController = new CourseController(
  createCourseUseCase,
  getCourseUseCase,
  listCoursesUseCase,
  updateCourseUseCase,
  deleteCourseUseCase,
);

router.get("/", authMiddleware, (req, res) => courseController.list(req, res));
router.get("/:id", authMiddleware, validateUUID("id"), (req, res) =>
  courseController.get(req, res),
);
router.post("/", authMiddleware, requireRole(Role.LECTURER), (req, res) =>
  courseController.create(req, res),
);
router.patch(
  "/:id",
  authMiddleware,
  requireRole(Role.LECTURER),
  validateUUID("id"),
  (req, res) => courseController.update(req, res),
);
router.delete(
  "/:id",
  authMiddleware,
  requireRole(Role.LECTURER),
  validateUUID("id"),
  (req, res) => courseController.delete(req, res),
);

export default router;
