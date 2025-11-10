import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  userName: {
    type: String,
    unique: true,
    required: [true, "user name required"],
    minLength: [3, "too short user name"],
  },
  name: {
    type: String,
    minLength: [3, "too short user name"],
  },
  password: {
    type: String,
    required: [true, "Password required"],
    minLength: [6, "too short Password"],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],  
    default: 'user',
    required: [true, "role required"],
  }
}, { timestamps: true });

export const userModel = mongoose.model("User", userSchema);
