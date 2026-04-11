import { Router } from "express";
import validate from "../../middleware/validate.middleware";
import RegisterDto from "./dto/register.dto";
import * as controller from "./auth.controllers";
import LoginDto from "./dto/login.dto";
import { authenticate } from "./middleware/auth.middleware";

const router: Router = Router();

router.post("/register", validate(RegisterDto), controller.register);
router.post("/login", validate(LoginDto), controller.login);

router.post("/refresh-token", authenticate, controller.refreshToken);
router.post("/logout", authenticate, controller.logout);

router.post("/forgot-password", authenticate, controller.forgotPassword);
router.post("/reset-password", authenticate, controller.resetPassword);

router.get("/verify-email", controller.verifyEmail);

export default router;
