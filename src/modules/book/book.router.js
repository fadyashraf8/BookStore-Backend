import express from "express";
const bookRouter = express.Router();
import * as authController from "../credentials/credentials.controller.js";
import * as bookController from "./book.controller.js";
import upload from "../../middleware/fileUpload.js";

bookRouter
  .route("/")
  .post(
    authController.protectedRoutes,
    authController.allowTo("admin"),
    upload.single("bookCoverImage"),
    bookController.addBook
  )
  .get(bookController.getAllBooks);

bookRouter
  .route("/:id")
  .get(bookController.getOneBook)
  .put(
    authController.protectedRoutes,
    upload.single("bookCoverImage"),
    bookController.updateBook
  )
  .delete(authController.protectedRoutes, bookController.deleteBook);

export default bookRouter;
