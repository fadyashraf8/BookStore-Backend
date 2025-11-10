import mongoose from "mongoose";



export default function dbConnection(){
    mongoose
  .connect(`mongodb://127.0.0.1:27017/BookStore`)
  .then((res) => {
    console.log("Succes");
  })
  .catch((err) => {
    console.log("err", err);
  });

}