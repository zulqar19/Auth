import z from "zod"
import BaseDto from "../../../dto/base.dto"

const registerSchema = z.object({
        firstName: z.string().min(2 , {message: "Required ,Too short" }).max(45 , {message : "Too long"}).trim(),
        lastName: z.string().min(2).max(45).trim().optional(),

        email: z.email("Email is required").max(322).trim().toLowerCase(),
        password: z.string().min(8, "Password must be 8 characters").max(66)
        
        // .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character")
    })

    export type RegisterInput = z.infer<typeof registerSchema>


class RegisterDto extends BaseDto{
    static schema = registerSchema
}

export default RegisterDto