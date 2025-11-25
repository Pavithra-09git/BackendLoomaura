import CartItem from "../models/CartItem.js";
import Product from "../models/Product.js";

const normalizeQuantity = (value = 1) => {
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed < 1) return 1;
  if (parsed > 20) return 20;
  return parsed;
};

const requireUserId = (source) => {
  const userId = source?.userId;
  if (!userId) {
    throw new Error("userId is required");
  }
  return userId;
};

export const getCartItems = async (req, res, next) => {
  try {
    const userId = requireUserId(req.query);
    const items = await CartItem.find({ userId })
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

export const addCartItem = async (req, res, next) => {
  try {
    const userId = requireUserId(req.body);
    const { categorySlug, legacyId } = req.body;
    const quantity = normalizeQuantity(req.body.quantity);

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

    let item = await CartItem.findOne({ userId, product: product._id });
    if (item) {
      item.quantity = normalizeQuantity(item.quantity + quantity);
      await item.save();
    } else {
      item = await CartItem.create({
        userId,
        product: product._id,
        quantity,
      });
    }

    await item.populate("product");
    res.status(201).json(item);
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const userId = requireUserId(req.body);
    const quantity = normalizeQuantity(req.body.quantity);

    const item = await CartItem.findOneAndUpdate(
      { _id: req.params.id, userId },
      { quantity },
      { new: true }
    ).populate("product");

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.json(item);
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

export const deleteCartItem = async (req, res, next) => {
  try {
    const userId = requireUserId(req.body);

    const item = await CartItem.findOneAndDelete({
      _id: req.params.id,
      userId,
    });

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    res.status(204).send();
  } catch (error) {
    if (error.message === "userId is required") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
};

