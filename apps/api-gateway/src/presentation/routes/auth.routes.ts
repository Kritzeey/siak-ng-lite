import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";

const router = Router();
const authController = new AuthController();

router.post("/sign-up", authController.signUp);
router.post("/log-in", authController.logIn);
router.get("/me", authController.getMe);
router.post("/logout", authController.logout);

export default router;
