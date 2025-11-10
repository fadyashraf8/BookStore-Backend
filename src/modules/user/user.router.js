import express from 'express';
const userRouter = express.Router();
import * as authController from "../credentials/credentials.controller.js";
import * as userController from "./user.controller.js";

userRouter.route('/me').get(authController.protectedRoutes,userController.getUserData);
userRouter.route('/').get(authController.protectedRoutes,authController.allowTo("admin"),userController.getAllUser);


userRouter.route('/:id').patch(authController.protectedRoutes,authController.allowTo("admin"),userController.updateUserRole);


userRouter.route('/:id').delete(authController.protectedRoutes,authController.allowTo("admin"),userController.deleteUser);

export default userRouter