import { Router } from "express";
import validate from "../../middleware/validate.middleware";
import RegisterDto from "./dto/register.dto";
import * as controller from "./auth.controllers";
import LoginDto from "./dto/login.dto";

const router: Router = Router();

router.post("/register", validate(RegisterDto), controller.register);
router.post("/login", validate(LoginDto), controller.login);

router.post("/refresh-token", controller.refreshToken);

router.get("/verify-email", controller.verifyEmail);

export default router;
