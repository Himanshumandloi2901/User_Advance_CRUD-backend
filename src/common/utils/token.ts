import jwt, { Secret, SignOptions } from "jsonwebtoken";

const accessSecret: Secret =
  process.env.JWT_ACCESS_SECRET || "access_secret";

const refreshSecret: Secret =
  process.env.JWT_REFRESH_SECRET || "refresh_secret";

export const generateAccessToken = (
  payload: object
) => {
  return jwt.sign(
    payload,
    accessSecret,
    {
      expiresIn:
        process.env.ACCESS_TOKEN_EXPIRY || "15m",
    } as SignOptions
  );
};

export const generateRefreshToken = (
  payload: object
) => {
  return jwt.sign(
    payload,
    refreshSecret,
    {
      expiresIn:
        process.env.REFRESH_TOKEN_EXPIRY || "7d",
    } as SignOptions
  );
};

export const verifyAccessToken = (
  token: string
) => {
  return jwt.verify(token, accessSecret);
};

export const verifyRefreshToken = (
  token: string
) => {
  return jwt.verify(token, refreshSecret);
};