import {Router} from "express"
import validate from "../../middleware/validate.middleware"
import RegisterDto from "./dto/register.dto"
import * as controller from "./auth.controllers"

const router: Router = Router()

router.post("/register" , validate(RegisterDto), controller.register)

export default router
