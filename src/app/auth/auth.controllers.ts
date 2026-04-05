import {Request , Response} from "express"
import * as authService from "./auth.service"
import ApiResponse from "../../utils/api-response"



const register = async (req: Request , res: Response) => {
    const user = await authService.register(req.body)
    ApiResponse.created(res , "Registered successfully" , user)
}

export {register}