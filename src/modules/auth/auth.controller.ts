import { Request, Response } from "express";

import * as service from "./auth.service";


// REGISTER
export const register = async (
  req: Request,
  res: Response
) => {
  const user =
    await service.register(req.body);

  res.json(user);
};


// LOGIN
export const login = async (
  req: Request,
  res: Response
) => {
  const data = await service.login(
    req.body.email,
    req.body.password
  );

  res.json(data);
};


// REFRESH TOKEN
export const refreshToken = async (
  req: Request,
  res: Response
) => {
  const data =
    await service.refreshTokenService(
      req.body.token
    );

  res.json(data);
};


// LOGOUT
export const logout = async (
  req: Request,
  res: Response
) => {
  const userId = (req as any).user.id;

  const data =
    await service.logout(userId);

  res.json(data);
};


// FORGOT PASSWORD
export const forgotPassword = async (
  req: Request,
  res: Response
) => {
  const data =
    await service.forgotPassword(
      req.body.email
    );

  res.json(data);
};


// RESET PASSWORD
export const resetPassword = async (
  req: Request,
  res: Response
) => {
  const data =
    await service.resetPassword(
      req.body.token,
      req.body.password
    );

  res.json(data);
};