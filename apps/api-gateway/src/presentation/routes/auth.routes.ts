import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { createAuthMiddleware } from "../middlewares/auth.middleware";
import { JwtTokenGenerator } from "../../infrastructure/auth/jwt-token-generator";

const router = Router();
const authController = new AuthController();
const tokenGenerator = new JwtTokenGenerator();
const authMiddleware = createAuthMiddleware(tokenGenerator);

router.post("/sign-up", authController.signUp);
router.post("/log-in", authController.logIn);
router.get("/me", authMiddleware, authController.getMe);
router.post("/logout", authController.logout);

export default router;
