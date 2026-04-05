import z from 'zod';
import BaseDto from '../../../dto/base.dto';

const LoginSchema = z.object({
    email: z.email("Email is required").toLowerCase().trim().max(322),
    password: z.string().min(8 , "Password must be 8 character").max(66)
})

export type LoginInput = z.infer<typeof LoginSchema>

class LoginDto extends BaseDto{
    static schema = LoginSchema
}

export default LoginDto