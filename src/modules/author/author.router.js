import express from "express";
const authorRouter = express.Router();
import * as credentialsController from "../credentials/credentials.controller.js";
import * as authorController from "./author.controller.js";

authorRouter
  .route("/")
  .post(
    credentialsController.protectedRoutes,
    credentialsController.allowTo("admin"),
    authorController.addAuthor
  )
  .get(authorController.getAllAuthors);

authorRouter
  .route("/:id")
  .get(authorController.getOneAuthor)
  .put(
    credentialsController.protectedRoutes,
    credentialsController.allowTo("admin"),

    authorController.updateAuthor
  )
  .delete(
    credentialsController.protectedRoutes,
    credentialsController.allowTo("admin"),
    authorController.deleteAuthor
  );

export default authorRouter;
