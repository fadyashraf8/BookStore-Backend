import mongoose from "mongoose";

const cartSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Types.ObjectId,
      ref: "user",
    },
    cartItems: [
      {
        book: {
          type: mongoose.Types.ObjectId,
          ref: "book",
        },
         quantity: {
          type: Number,
          default:1
        },
        price: {
          type: Number,
        },
      },
    ],

    totalPrice: {
      type: Number,
    },
  },
  { timestamps: true }
);

export const cartModel = mongoose.model("cart", cartSchema);
