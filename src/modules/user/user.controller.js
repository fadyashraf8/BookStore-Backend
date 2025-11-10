import { userModel } from "../../../models/user.model.js";
import { catchAsyncError } from "../../middleware/ErrorHandling.js";
import { AppError } from "../../utils/AppError.js";




const getUserData = catchAsyncError(async (req, res, next) => {

  console.log(req.user);
  


    let userData = await userModel.findOne({ userName: req.user.userName });
    // console.log("userData",userData);
    res.status(200).json({
      message: "success",
      userId: userData._id,
      userName: userData.userName,
      name: userData.name,
    });
  

});
const getAllUser = catchAsyncError(async (req, res, next) => {
  let result = await userModel.find();

  !result && next(new AppError("Users Not Found"));
  result && res.status(200).json({ message: "success", result });
});

const updateUserRole = catchAsyncError(async (req, res, next) => {
   let {id}=req.params

  // console.log(id);
  
  let result = await userModel.findByIdAndUpdate(id,{role:"admin"},{ new: true });
  //  let result = await userModel.findById(id);

  !result && next(new AppError("Users Not Found"));
  result && res.status(200).json({ message: "success", result });
});


const deleteUser = catchAsyncError(async (req, res, next) => {
   let {id}=req.params

  
  let result = await userModel.findByIdAndDelete(id);

  !result && next(new AppError("User Not Found"));
  result && res.status(200).json({ message: "success", result });
});
export {  getUserData, getAllUser,updateUserRole,deleteUser };
