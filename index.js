import express from "express";
// import mongoose from "mongoose";
import cors from "cors";
import dbConnection from "./dbConnection/dbConnection.js";
import userRouter from "./src/modules/user/user.router.js";
import bookRouter from "./src/modules/book/book.router.js";
import dotenv from "dotenv";
import credentialsRouter from "./src/modules/credentials/credentials.router.js";
import authorRouter from "./src/modules/author/author.router.js";
import cartRouter from "./src/modules/cart/cart.router.js";
const app = express();
const port = 3000;

dotenv.config();

app.use(express.json());
app.use(express.static("uploads"));

app.use(cors());

dbConnection();

app.use("/authors", authorRouter);
app.use("/credentials", credentialsRouter);
app.use("/users", userRouter);
app.use("/books", bookRouter);
app.use("/carts", cartRouter);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({ err: err.message, statusCode });
});

app.get("/", (req, res) => res.send("Hello World!"));
app.listen(port, () => console.log(`Example app listening on port ${port}!`));
