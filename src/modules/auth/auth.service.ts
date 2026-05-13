import jwt from "jsonwebtoken";

import User from "../user/user.model";

import {
  comparePassword,
  hashPassword,
} from "../../common/utils/hash";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../common/utils/token";

import { generateResetToken } from "../../common/utils/resetToken";


// REGISTER
export const register = async (data: any) => {
  const existingUser = await User.findOne({
    email: data.email,
  });

  if (existingUser) {
    throw new Error("Email already exists");
  }

  const hashedPassword = await hashPassword(
    data.password
  );

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
  });

  return user;
};


// LOGIN
export const login = async (
  email: string,
  password: string
) => {
  const user = await User.findOne({ email });

  if (!user) {
    throw new Error("User not found");
  }

  const isMatch = await comparePassword(
    password,
    user.password
  );

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

  const payload = {
    id: user._id,
  };

  const accessToken =
    generateAccessToken(payload);

  const refreshToken =
    generateRefreshToken(payload);

  user.refreshToken = refreshToken;

  await user.save();

  return {
    accessToken,
    refreshToken,
  };
};


// REFRESH TOKEN
export const refreshTokenService = async (
  token: string
) => {
  const decoded: any = jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET!
  );

  const user = await User.findById(decoded.id);

  if (
    !user ||
    user.refreshToken !== token
  ) {
    throw new Error("Invalid refresh token");
  }

  const accessToken =
    generateAccessToken({
      id: user._id,
    });

  return { accessToken };
};


// LOGOUT
export const logout = async (
  userId: string
) => {
  await User.findByIdAndUpdate(userId, {
    refreshToken: null,
  });

  return {
    message: "Logout successful",
  };
};


// FORGOT PASSWORD
export const forgotPassword = async (
  email: string
) => {
  const user = await User.findOne({
    email,
  });

  if (!user) {
    throw new Error("User not found");
  }

  const token = generateResetToken();

  user.resetPasswordToken = token;

  user.resetPasswordExpiry =
    new Date(Date.now() + 10 * 60 * 1000);

  await user.save();

  console.log("Reset Token:", token);

  return {
    message: "Reset token generated",
  };
};


// RESET PASSWORD
export const resetPassword = async (
  token: string,
  password: string
) => {
  const user = await User.findOne({
    resetPasswordToken: token,

    resetPasswordExpiry: {
      $gt: new Date(),
    },
  });

  if (!user) {
    throw new Error("Invalid or expired token");
  }

  user.password =
    await hashPassword(password);

  user.resetPasswordToken = undefined;

  user.resetPasswordExpiry = undefined;

  await user.save();

  return {
    message: "Password reset successful",
  };
};