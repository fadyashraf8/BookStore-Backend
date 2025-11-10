import mongoose from "mongoose";

const authorSchema = mongoose.Schema(
  {
    authorName: {
      type: String,
      unique: true,
      required: [true, "authorName required"],
      minLength: [3, "too short user name"],
    },

    description: {
      type: String,
      minLength: [4, "too short description"],
    },

  },
  { timestamps: true }
);

export const authorModel = mongoose.model("author", authorSchema);
