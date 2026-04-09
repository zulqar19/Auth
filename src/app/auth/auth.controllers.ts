import { Request, Response } from "express";
import * as authService from "./auth.service";
import ApiResponse from "../../utils/api-response";
import ApiError from "../../utils/api-error";

const register = async (req: Request, res: Response) => {
  const user = await authService.register(req.body);
  ApiResponse.created(res, "Registered successfully", user);
};

const login = async (req: Request, res: Response) => {
  const user: any = await authService.login(req.body);
  ApiResponse.ok(res, "Login Successfully", user);
};

const verifyEmail = async (req: Request, res: Response) => {
  const { token } = req.query;

  if (!token || typeof token !== "string") {
    throw ApiError.badRequest("Verification token is missing or invalid");
  }

  const user: any = await authService.verifyEmail(token);
  return ApiResponse.ok(
    res,
    "Email verified successfully. You can now login.",
    user,
  );
};

const refreshToken = async (req: Request, res: Response) => {
  const { token } = req.body;

  if (!token || typeof token !== "string") {
    throw ApiError.badRequest("Refresh token is missing or invalid");
  }

  const tokens: any = await authService.refreshToken(token);
  return ApiResponse.ok(res, "Token refreshed successfully", tokens);
};

export { register, login, verifyEmail, refreshToken };
