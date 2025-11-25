import mongoose from "mongoose";

const cartItemSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, min: 1, default: 1 },
  },
  { timestamps: true }
);

cartItemSchema.index({ userId: 1, product: 1 }, { unique: true });

export const CartItem = mongoose.model("CartItem", cartItemSchema);

export default CartItem;

