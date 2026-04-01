import { Router } from "express";
import { DrizzleUserRepository } from "../../infrastructure/repositories/drizzle-user.repository";
import { BcryptPasswordHasher } from "../../infrastructure/auth/bcrypt-password-hasher";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";
import { AuthController } from "../controllers/auth.controller";
import { SignUp } from "../../application/use-cases/sign-up";
import { LogIn } from "../../application/use-cases/log-in";
import { createAuthMiddleware } from "../middlewares/auth.middleware";

const router = Router();

const userRepository = new DrizzleUserRepository();
const passwordHasher = new BcryptPasswordHasher();
const tokenGenerator = new JwtTokenGenerator();

const signUpUseCase = new SignUp(userRepository, passwordHasher);
const logInUseCase = new LogIn(userRepository, passwordHasher, tokenGenerator);

const authController = new AuthController(signUpUseCase, logInUseCase);
const authMiddleware = createAuthMiddleware(tokenGenerator);

router.post("/sign-up", (req, res) => authController.signup(req, res));
router.post("/log-in", (req, res) => authController.login(req, res));
router.get("/me", authMiddleware, (req, res) => authController.getMe(req, res));

export default router;
