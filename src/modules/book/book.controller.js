import { bookModel } from "../../../models/book.model.js";
import { userModel } from "../../../models/user.model.js";
import { uploadToCloudinary } from "../../middleware/cloudinaryConfig.js";
import { catchAsyncError } from "../../middleware/ErrorHandling.js";
import { ApiFeatures } from "../../utils/ApiFeatures.js";
import { AppError } from "../../utils/AppError.js";

const addBook = catchAsyncError(async (req, res, next) => {
  const { title } = req.body;
  if (!req.file) {
    return next(new AppError("Book cover image is required", 400));
  }

  try {
    const cloudinaryResult = await uploadToCloudinary(req.file.buffer, "books");
    let isExist = await bookModel.findOne({ title });
    if (isExist) return next(new AppError("Book Title Already Exists", 409));
    const result = new bookModel({
      ...req.body,
      createdBy: req.user._id,
      bookCoverImage: cloudinaryResult.secure_url,
    });
    await result.save();
    res.status(201).json({
      message: "Book added successfully",
      result,
    });
  } catch (error) {
    return next(new AppError("Failed to upload image", 500));
  }
});
const getAllBooks = catchAsyncError(async (req, res, next) => {
  const allowedSortFields = ["price", "publishedYear", "title", "createdAt"];
  if (req.query.sort) {
    const sortFields = req.query.sort.split(",").map((s) => s.replace(/^-/, ""));
    const invalid = sortFields.find((f) => !allowedSortFields.includes(f));
    if (invalid) return next(new AppError("Invalid sort", 400));
  }

  let apifeatures = new ApiFeatures(
    bookModel.find().populate("author", "-description -createdAt -updatedAt"),
    req.query
  )
    .filter()
    .search()
    .sort()
    .fields()
    .paginate();

  let result = await apifeatures.mongooseQuery;
  res.status(200).json({
    message: "success",
    page: apifeatures.page,
    limit: apifeatures.limit,
    result,
  });
});


const getOneBook = catchAsyncError(async (req, res, next) => {
  let { id } = req.params;

  let result = await bookModel
    .findById(id)
    .populate("author", " -description -createdAt -updatedAt");

  !result && next(new AppError("Book Not Found"));
  result && res.status(200).json({ message: "success", result });
});
const updateBook = catchAsyncError(async (req, res, next) => {
  const { id } = req.params;
  let book = await bookModel.findById(id);
  !book && next(new AppError("Book Not Found", 404));

  if (req.user.role == "admin" || req.user._id == book.createdBy) {
    if (req.file) {
      console.log("Here");

      try {
        const cloudinaryResult = await uploadToCloudinary(
          req.file.buffer,
          "books"
        );
        req.body.bookCoverImage = cloudinaryResult.secure_url;
      } catch (error) {
        return next(new AppError("Failed to upload image", 500));
      }
    }
    let result = await bookModel.findByIdAndUpdate(id, req.body, { new: true });

    result && res.status(200).json({ message: "success", result });
  } else {
    next(
      new AppError(`You Can Not Do This Action You Are ${req.user.role}`, 401)
    );
  }
});

const deleteBook = catchAsyncError(async (req, res, next) => {
  let { id } = req.params;
  console.log(id);

  let book = await bookModel.findById(id);
  !book && next(new AppError("Book Not Found", 404));

  if (req.user.role == "admin" || book.createdBy == req.user._id) {
    let result = await bookModel.findByIdAndDelete(id);
    res.status(200).json({ message: "success", result });
  } else {
    next(
      new AppError(`You Can Not Do This Action You Are ${req.user.role}`, 401)
    );
  }
});
export { addBook, getAllBooks, getOneBook, updateBook, deleteBook };
