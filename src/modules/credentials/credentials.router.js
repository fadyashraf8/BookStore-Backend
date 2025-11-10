import express from 'express';
const credentialsRouter = express.Router();
import * as authController from "./credentials.controller.js";

credentialsRouter.route('/signUp').post(authController.signUp);
credentialsRouter.route('/signIn').post(authController.signIn);

export default credentialsRouter