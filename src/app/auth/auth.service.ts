import { eq } from "drizzle-orm"
import { db } from "../../db"
import { User, usersTable } from "../../db/schema"
import ApiError from "../../utils/api-error"
import { RegisterInput } from "./dto/register.dto"

const register = async (data : RegisterInput) => {
    const {firstName , lastName , email , password} =data
    const existing = await db.select().from(usersTable).where(eq(usersTable.email , email)).limit(1)

    if(existing.length > 0) throw ApiError.conflict("Email already exist")
    
    const [user] = await db.insert(usersTable).values({
        firstName,
        lastName,
        email,
        password,
    }).returning()

    const {password: __, id: ____, refreshToken: _____, salt: ______,resetPasswordExpires: _, resetPasswordToken: ___,  ...userObj} = user as User
    return userObj

}

export {
    register
}