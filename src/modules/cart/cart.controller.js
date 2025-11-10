import { bookModel } from "../../../models/book.model.js";
import { cartModel } from "../../../models/cart.model.js";
import { catchAsyncError } from "../../middleware/ErrorHandling.js";
import { AppError } from "../../utils/AppError.js";


function calc(cart) {
    let totalOrderPrice = 0
    cart.cartItems.forEach(e => {
      totalOrderPrice += e.quantity * e.price
    })
    
    cart.totalPrice=totalOrderPrice
}
const addToCart = catchAsyncError(async (req, res, next) => {
  let book = await bookModel.findById(req.body.book);
  !book && next(AppError("Book Not Found", 404));
  let isCartExist = await cartModel.findOne({ user: req.user._id });
  req.body.price = book.price;
  if (!isCartExist) {
    let result = new cartModel({
      user: req.user._id,
      cartItems: [req.body],
    });
calc(result)

    await result.save();
    res.status(201).json({ message: "Cart Added Successfully", result });
  }

  let item = isCartExist.cartItems.find(
    (el) => el.book.toString() === req.body.book.toString()
  );

  if (item) {

    item.quantity = item.quantity + 1;
  } else {
    isCartExist.cartItems.push(req.body);
  }
calc(isCartExist)
  
  await isCartExist.save()
  res.json({ message: "success", isCartExist });
});

const removeFromCart = catchAsyncError(async (req, res, next) => {
  let result = await cartModel.findOneAndUpdate(
    { user: req.user._id },
    { $pull: { cartItems: { _id: req.params.id } } },
    { new: true }
  );

  !result && next(new AppError(`Book not found `, 401));
  result && res.status(200).json({ message: "success", result });
});
export { addToCart, removeFromCart };
