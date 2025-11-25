import Product from "../models/Product.js";
import seedProducts from "../data/products.js";

export const ensureSeedData = async () => {
  const existing = await Product.countDocuments();
  if (existing > 0) {
    return { inserted: 0, skipped: existing };
  }

  await Product.insertMany(seedProducts);
  return { inserted: seedProducts.length, skipped: 0 };
};

export default ensureSeedData;

