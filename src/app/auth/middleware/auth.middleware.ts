import { NextFunction, Request, Response } from "express";
import { verifyAccessToken } from "../../../utils/jwt.utils";
import ApiError from "../../../utils/api-error";
import { db } from "../../../db";
import { usersTable } from "../../../db/schema";
import { eq } from "drizzle-orm";
import { JwtPayload } from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    id: string;
    fullName: string;
    email: string;
  };
}

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const accessToken = req.headers.authorization;
  let jwtToken: string | undefined;

  if (accessToken?.startsWith("Bearer")) {
    jwtToken = accessToken.split(" ")[1];
  }

  if (!jwtToken) throw ApiError.unauthorized("Not Autheticated");
  const decoded = (await verifyAccessToken(jwtToken)) as JwtPayload & {
    user: string;
  };

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.id, decoded.user));

  if (!user) throw ApiError.unauthorized("User not found");

  req.user = {
    id: user.id,
    fullName: user.firstName + " " + user.lastName,
    email: user.email,
  };
};
