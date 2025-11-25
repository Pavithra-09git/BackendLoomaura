import WishlistItem from "../models/WishlistItem.js";
import Product from "../models/Product.js";

const requireUserId = (source) => {
  const userId = source?.userId;
  if (!userId) {
    throw new Error("userId is required");
  }
  return userId;
};

export const getWishlist = async (req, res, next) => {
  try {
    const userId = requireUserId(req.query);
    const items = await WishlistItem.find({ userId })
      .populate("product")
      .sort({ createdAt: -1 });
    res.json({ data: items });
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

export const addToWishlist = async (req, res, next) => {
  try {
    const userId = requireUserId(req.body);
    const { categorySlug, legacyId } = req.body;

    if (!categorySlug || legacyId === undefined) {
      return res
        .status(400)
        .json({ message: "categorySlug and legacyId are required" });
    }

    const product = await Product.findOne({
      categorySlug,
      legacyId: Number(legacyId),
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const item = await WishlistItem.findOneAndUpdate(
      { userId, product: product._id },
      {},
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).populate("product");

    res.status(201).json(item);
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

export const removeFromWishlist = async (req, res, next) => {
  try {
    const userId = requireUserId(req.body);
    const item = await WishlistItem.findOneAndDelete({
      _id: req.params.id,
      userId,
    });

    if (!item) {
      return res.status(404).json({ message: "Wishlist item not found" });
    }

    res.status(204).send();
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

