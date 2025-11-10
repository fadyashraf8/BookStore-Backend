import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
  {
    title: {
      type: String,
      unique: true,
      required: [true, "title required"],
      minLength: [3, "too short user name"],
    },
    bookCoverImage: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      minLength: [20, "too short description"],
    },
    genre: {
      type: String,
      minLength: [5, "too short genre"],
    },
    price: {
      type: Number,
      min: 1,
    },
    publishedYear: {
      type: Number,
    },
    createdBy: {
      type: mongoose.Types.ObjectId,
      ref: "user",
    },
       author: {
      type: mongoose.Types.ObjectId,
      ref: "author",
    },
  
  },
  { timestamps: true }
);

export const bookModel = mongoose.model("book", bookSchema);
