import { and, eq, gt } from "drizzle-orm";
import { db } from "../../db";
import { User, usersTable } from "../../db/schema";
import ApiError from "../../utils/api-error";
import { RegisterInput } from "./dto/register.dto";
import { LoginInput } from "./dto/login.dto";
import bcrypt from "bcrypt";
import {
  generateAccessToken,
  generateRandomToken,
  generateRefreshToken,
  verifyRefreshToken,
} from "../../utils/jwt.utils";
import crypto, { hash } from "crypto";
import {
  sendResetPasswordEmail,
  sendVerificationEmail,
} from "../../utils/mail";

const register = async (data: RegisterInput) => {
  const { firstName, lastName, email, password } = data;
  const existing = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email))
    .limit(1);

  if (existing.length > 0) throw ApiError.conflict("Email already exist");

  // hash password and salt
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const { rawToken, hashedToken } = generateRandomToken();

  const [user] = await db
    .insert(usersTable)
    .values({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      salt,
      verificationToken: hashedToken,
    })
    .returning();

  // verify Email and send verification email here
  try {
    await sendVerificationEmail(email, rawToken);
    console.log(`Verification Email sent to: ${email}`);
  } catch (error) {
    console.error("Email sending failed:", error);
    // Note: User DB mein create ho chuka hai,
    // ya user ko login par 'resend email' ka option dein.
  }
  // remove sensitive data before returning user object
  const {
    password: __,
    id: ____,
    refreshToken: _____,
    salt: ______,
    resetPasswordExpires: _,
    resetPasswordToken: ___,
    verificationToken: _______,
    ...userObj
  } = user as User;
  return userObj;
};

const verifyEmail = async (token: string) => {
  const hashedEmailToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.verificationToken, hashedEmailToken))
    .limit(1);

  console.log(user);

  if (!user) throw ApiError.notFound("User not found");

  await db
    .update(usersTable)
    .set({
      emailVerified: true,
      verificationToken: null,
    })
    .where(eq(usersTable.id, user.id));

  const {
    password: __,
    id: ____,
    refreshToken: _____,
    salt: ______,
    resetPasswordExpires: _,
    resetPasswordToken: ___,
    verificationToken: _______,
    ...userObj
  } = user as User;
  return userObj;
};

const login = async (data: LoginInput) => {
  const { email, password } = data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (!user) throw ApiError.notFound("Email does not exist");

  const isMatched = await bcrypt.compare(password, user.password || "");

  if (!isMatched) throw ApiError.unauthorized("Invalid Email or Password");

  // email is verified or not check here

  if (!user.emailVerified) throw ApiError.unauthorized("Email not verified");

  // generate access token and refresh token here

  const accessToken = await generateAccessToken({ user: user.id });
  const refreshToken = await generateRefreshToken({ user: user.id });

  const hashedRefreshToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  await db
    .update(usersTable)
    .set({ refreshToken: hashedRefreshToken })
    .where(eq(usersTable.id, user.id));

  const {
    password: __,
    refreshToken: _____,
    salt: ______,
    resetPasswordExpires: _,
    resetPasswordToken: ___,
    verificationToken: _______,
    ...userObj
  } = user as User;

  return { userObj, accessToken, refreshToken };
};

const refreshToken = async (token: string) => {
  try {
    await verifyRefreshToken(token);
  } catch {
    throw ApiError.unauthorized("Invalid refresh token");
  }
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.refreshToken, hashedToken))
    .limit(1);

  if (!user) throw ApiError.unauthorized("Invalid refresh token");

  const accessToken = await generateAccessToken({ user: user.id });
  const refreshToken = await generateRefreshToken({ user: user.id });

  const hashedRefreshToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  await db
    .update(usersTable)
    .set({ refreshToken: hashedRefreshToken })
    .where(eq(usersTable.id, user.id));

  return { accessToken, refreshToken };
};

const logout = async (refreshToken: string) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(refreshToken)
    .digest("hex");

  await db
    .update(usersTable)
    .set({ refreshToken: null })
    .where(eq(usersTable.refreshToken, hashedToken));

  return;
};

const forgotPassword = async (email: string) => {
  if (typeof email !== "string")
    throw ApiError.badRequest("Provide valid email");

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (!user) throw ApiError.notFound("User not found with this email");

  const { rawToken, hashedToken } = generateRandomToken();

  const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 min

  await db
    .update(usersTable)
    .set({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: resetTokenExpiry,
    })
    .where(eq(usersTable.id, user.id));

  await sendResetPasswordEmail(email, rawToken);

  return;
};

const resetPassword = async (token: string, newPassword: string) => {
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  const [user] = await db
    .select()
    .from(usersTable)
    .where(
      and(
        eq(usersTable.resetPasswordToken, hashedToken),
        gt(usersTable.resetPasswordExpires, new Date()),
      ),
    )
    .limit(1);

  if (!user) throw ApiError.badRequest("Invalid or expired reset token");

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(newPassword, salt);
  await db
    .update(usersTable)
    .set({
      password: hashedPassword,
      salt,
      resetPasswordToken: null,
      resetPasswordExpires: null,
    })
    .where(eq(usersTable.id, user.id));

  return;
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
