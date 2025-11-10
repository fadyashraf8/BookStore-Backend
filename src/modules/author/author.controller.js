import { authorModel } from "../../../models/author.model.js";
import { bookModel } from "../../../models/book.model.js";
import { userModel } from "../../../models/user.model.js";
import { uploadToCloudinary } from "../../middleware/cloudinaryConfig.js";
import { catchAsyncError } from "../../middleware/ErrorHandling.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import { AppError } from "../../utils/AppError.js";

const addAuthor = catchAsyncError(async (req, res, next) => {
  const { authorName } = req.body;

  
  let isExist = await authorModel.findOne({ authorName });

  if (isExist) return next(new AppError("Author Name Already Exists", 409));

  const result = new authorModel(req.body);

  await result.save();

  res.status(201).json({
    message: "Author added successfully",
    result,
  });
});

const getAllAuthors = catchAsyncError(async (req, res, next) => {
  let result = await authorModel.find();
  res.status(200).json({ message: "success", result });
});

const getOneAuthor = catchAsyncError(async (req, res, next) => {
  let { id } = req.params;

  let result = await authorModel.findById(id);

  console.log(result);

  !result && next(new AppError("author Not Found"));
  result && res.status(200).json({ message: "success", result });
});
const updateAuthor = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  let author = await authorModel.findById(id);
  !author && next(new AppError("Author Not Found", 404));

    let result = await authorModel.findByIdAndUpdate(id, req.body, { new: true });

    result && res.status(200).json({ message: "success", result });


  
});

const deleteAuthor = catchAsyncError(async (req, res, next) => {
  let { id } = req.params;

  let author = await authorModel.findById(id);
  !author && next(new AppError("author Not Found", 404));

    let result = await authorModel.findByIdAndDelete(id);
    result && res.status(200).json({ message: "success", result });

});
export { addAuthor, getAllAuthors, getOneAuthor, updateAuthor, deleteAuthor };
