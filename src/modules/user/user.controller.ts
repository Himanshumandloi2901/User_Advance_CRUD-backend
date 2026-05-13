import { Request, Response } from "express";

import User from "./user.model";


// GET ALL USERS
export const getUsers = async (
  req: Request,
  res: Response
) => {
  const users = await User.find();

  res.json(users);
};


// GET CURRENT USER
export const getMe = async (
  req: Request,
  res: Response
) => {
  const userId = (req as any).user.id;

  const user = await User.findById(userId);

  res.json(user);
};


// UPDATE CURRENT USER
export const updateMe = async (
  req: Request,
  res: Response
) => {
  const userId = (req as any).user.id;

  const user =
    await User.findByIdAndUpdate(
      userId,
      req.body,
      {
        new: true,
      }
    );

  res.json(user);
};


// DELETE USER
export const deleteUser = async (
  req: Request,
  res: Response
) => {
  await User.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "User deleted",
  });
};