import { Request, Response } from "express";
import * as authService from "./auth.service";
import ApiResponse from "../../utils/api-response";
import ApiError from "../../utils/api-error";
import crypto from "crypto";
import { db } from "../../db";
import { usersTable } from "../../db/schema";
import { eq } from "drizzle-orm";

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
  const authHeader = req.headers.authorization;

  if (!authHeader) throw ApiError.badRequest("Refresh Token Missing");

  const token = authHeader.split(" ")[1];

  if (!token || typeof token !== "string") {
    throw ApiError.badRequest("Refresh token is missing or invalid");
  }

  const tokens: any = await authService.refreshToken(token);
  return ApiResponse.ok(res, "Token refreshed successfully", tokens);
};

const logout = async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) throw ApiError.badRequest("Refresh Token Missing");

  const token = authHeader.split(" ")[1];

  if (!token || typeof token !== "string") {
    throw ApiError.badRequest("Refresh token is missing or invalid");
  }
  await authService.logout(token);

  return ApiResponse.ok(res, "Logged out successfully", null);
};

const forgotPassword = async (req: Request, res: Response) => {
  const { email } = req.body;
  await authService.forgotPassword(email);
  return ApiResponse.ok(res, "Password reset email sent", null);
};

const resetPassword = async (req: Request, res: Response) => {
  const { token, newPassword } = req.body;

  if (!token || typeof token !== "string") {
    throw ApiError.badRequest("Reset token is missing or invalid");
  }

  if (!newPassword || typeof newPassword !== "string") {
    throw ApiError.badRequest("New password is missing or invalid");
  }

  await authService.resetPassword(token, newPassword);
  return ApiResponse.ok(res, "Password reset successfully", null);
};

export {
  register,
  login,
  verifyEmail,
  refreshToken,
  logout,
  forgotPassword,
  resetPassword,
};
