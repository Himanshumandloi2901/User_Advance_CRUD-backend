import { Router } from "express";

import {
  deleteUser,
  getMe,
  getUsers,
  updateMe,
} from "./user.controller";

import { protect } from "../../common/middleware/auth.middleware";

const router = Router();


/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get All Users
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of users
 */
router.get(
  "/",
  protect,
  getUsers
);



/**
 * @swagger
 * /api/users/me:
 *   get:
 *     summary: Get Current Logged In User
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user profile
 */
router.get(
  "/me",
  protect,
  getMe
);



/**
 * @swagger
 * /api/users/me:
 *   put:
 *     summary: Update Current User
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: User updated successfully
 */
router.put(
  "/me",
  protect,
  updateMe
);



/**
 * @swagger
 * /api/users/{id}:
 *   delete:
 *     summary: Delete User
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User deleted successfully
 */
router.delete(
  "/:id",
  protect,
  deleteUser
);

export default router;