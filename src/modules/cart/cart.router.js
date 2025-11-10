import express from "express";
import * as cartController from "./cart.controller.js";
import { protectedRoutes } from "../credentials/credentials.controller.js";

const cartRouter = express.Router();

cartRouter.route("/").post(protectedRoutes, cartController.addToCart);
cartRouter.route("/:id").delete(protectedRoutes, cartController.removeFromCart);

export default cartRouter;
