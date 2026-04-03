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
import { validateBody, validateUUID } from "../middlewares/validate.middleware";
import { Role } from "@siak/shared-types";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import { z } from "zod";

const router = Router();

const courseRepository = new DrizzleCourseRepository();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

const createCourseSchema = z.object({
  name: z.string().trim().min(1),
  code: z.string().trim().min(1).max(50),
  credits: z.number().int().min(0),
});

const updateCourseSchema = z
  .object({
    name: z.string().trim().min(1).optional(),
    code: z.string().trim().min(1).max(50).optional(),
    credits: z.number().int().min(0).optional(),
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field must be provided",
  });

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
router.post(
  "/",
  authMiddleware,
  requireRole(Role.LECTURER),
  validateBody(createCourseSchema),
  (req, res) => courseController.create(req, res),
);
router.patch(
  "/:id",
  authMiddleware,
  requireRole(Role.LECTURER),
  validateUUID("id"),
  validateBody(updateCourseSchema),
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
