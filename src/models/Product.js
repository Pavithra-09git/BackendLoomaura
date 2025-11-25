import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    legacyId: { type: Number, required: true },
    category: { type: String, required: true },
    categorySlug: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    currency: { type: String, default: "INR" },
    stock: { type: Number, default: 0 },
    image: { type: String, required: true },
    description: { type: String },
    tags: [{ type: String }],
    rating: { type: Number, min: 0, max: 5, default: 4.5 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.index({ categorySlug: 1, legacyId: 1 }, { unique: true });

export const Product = mongoose.model("Product", productSchema);

export default Product;

