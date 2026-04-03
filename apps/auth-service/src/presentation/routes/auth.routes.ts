import { Router } from "express";
import { DrizzleUserRepository } from "../../infrastructure/repositories/drizzle-user.repository";
import { BcryptPasswordHasher } from "../../infrastructure/auth/bcrypt-password-hasher";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import { AuthController } from "../controllers/auth.controller";
import { SignUp } from "../../application/use-cases/sign-up";
import { LogIn } from "../../application/use-cases/log-in";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { validateBody } from "../middlewares/validate.middleware";
import { z } from "zod";
import { Role } from "@siak/shared-types";

const router = Router();

const userRepository = new DrizzleUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const tokenGenerator = new JwtTokenGenerator();

const signUpUseCase = new SignUp(userRepository, passwordHasher);
const logInUseCase = new LogIn(userRepository, passwordHasher, tokenGenerator);

const authController = new AuthController(signUpUseCase, logInUseCase);
const authMiddleware = createAuthMiddleware(tokenGenerator);

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(72),
  name: z.string().trim().min(1),
  role: z.nativeEnum(Role),
});

const logInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/sign-up", validateBody(signUpSchema), (req, res) =>
  authController.signup(req, res),
);
router.post("/log-in", validateBody(logInSchema), (req, res) =>
  authController.login(req, res),
);
router.get("/me", authMiddleware, (req, res) => authController.getMe(req, res));

export default router;
