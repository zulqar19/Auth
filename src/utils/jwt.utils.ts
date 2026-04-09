import crypto from "crypto";
import jwt from "jsonwebtoken";

const generateRandomToken = () => {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const hashedToken = crypto
    .createHash("sha256")
    .update(rawToken)
    .digest("hex");

  return { rawToken, hashedToken };
};

const generateAccessToken = async (payload: object): Promise<string> => {
  return jwt.sign(payload, process.env.JWT_ACCESS_SECRET!, {
    expiresIn: Number(process.env.JWT_ACCESS_EXPIRES_IN) || "15m",
  });
};

const verifyAccessToken = async (token: string) => {
  return jwt.verify(token, process.env.JWT_ACCESS_SECRET!);
};

const generateRefreshToken = async (payload: object): Promise<string> => {
  return jwt.sign(payload, process.env.JWT_REFRESH_SECRET!, {
    expiresIn: Number(process.env.JWT_REFRESH_EXPIRES_IN) || "7d",
  });
};

const verifyRefreshToken = async (token: string) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET!);
};

export {
  generateRandomToken,
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
