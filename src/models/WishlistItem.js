import mongoose from "mongoose";

const wishlistItemSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  },
  { timestamps: true }
);

wishlistItemSchema.index({ userId: 1, product: 1 }, { unique: true });

export const WishlistItem = mongoose.model("WishlistItem", wishlistItemSchema);

export default WishlistItem;

