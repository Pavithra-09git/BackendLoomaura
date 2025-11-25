import Product from "../models/Product.js";

const parseLimit = (value) => {
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
};

export const listProducts = async (req, res, next) => {
  try {
    const { category, limit, search } = req.query;
    const query = {};

    if (category) {
      query.categorySlug = category;
    }
    if (search) {
      query.name = { $regex: search, $options: "i" };
    }

    let cursor = Product.find(query).sort({ createdAt: -1 });
    const limitNumber = parseLimit(limit);
    if (limitNumber) {
      cursor = cursor.limit(limitNumber);
    }

    const products = await cursor.exec();
    res.json({ data: products });
  } catch (error) {
    next(error);
  }
};

export const getProductByMongoId = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const getProductByCategoryAndLegacy = async (req, res, next) => {
  try {
    const { categorySlug, legacyId } = req.params;
    const legacyNumber = Number(legacyId);
    if (Number.isNaN(legacyNumber)) {
      return res.status(400).json({ message: "legacyId must be a number" });
    }

    const product = await Product.findOne({
      categorySlug,
      legacyId: legacyNumber,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

