import { userModel } from "../../../models/user.model.js";
import { catchAsyncError } from "../../middleware/ErrorHandling.js";
import { AppError } from "../../utils/AppError.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const signUp = catchAsyncError(async (req, res, next) => {
  let { userName, password, role, name } = req.body;
  let isExist = await userModel.findOne({ userName });
  if (isExist) return next(new AppError("User Name Already Exists", 409));

  let hashedPassword = bcrypt.hashSync(password, 8);
  let result = new userModel({
    ...req.body,
    password: hashedPassword,
  });
  await result.save();
  res.status(200).json({ message: "success", result });
});

const signIn = catchAsyncError(async (req, res, next) => {
  let { userName, password } = req.body;

  let isExist = await userModel.findOne({ userName });
  if (!isExist) return next(new AppError("incorrect email or password", 409));

  let comparePassword = bcrypt.compareSync(password, isExist.password);

  if (comparePassword && isExist) {
    let token = jwt.sign(
      { userName: isExist.userName, role: isExist.role },
      process.env.SECRET_KEY,
      {
        expiresIn: 60 * 60,
      }
    );
    console.log(token);
    return res.status(200).json({ message: "success", token });
  }

  next(new AppError(`incorrect email or password`, 401));
});

const allowTo = (...roles) => {
  return catchAsyncError(async (req, res, next) => {


    if (!roles.includes(req.user.role)) 
    return next(new AppError(`You Can Not Do This Action You Are ${req.user.role}`, 401))
    next()
    
  });
};

const protectedRoutes = catchAsyncError(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return next(new AppError("Token Not Provided (authHeader)", 401));
  }

  const token = authHeader.split(" ")[1];
  if (!token) return next(new AppError("Token Not Provided (Token)", 401));

  try {
    // verify will throw an error if expired or invalid
    let decoded = jwt.verify(token, process.env.SECRET_KEY);

    let userData = await userModel.findOne({ userName: decoded.userName });
    if (!userData) return next(new AppError("User NOT Found", 401));

    req.user = userData;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(new AppError("Token has expired, please log in again", 401));
    }
    return next(new AppError("Invalid Token", 401));
  }
});

export { signUp, signIn, allowTo, protectedRoutes };
