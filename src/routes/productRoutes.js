import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getProductByCategoryAndLegacy,
  getProductByMongoId,
  listProducts,
  updateProduct,
} from "../controllers/productController.js";

const router = Router();

router.get("/", listProducts);
router.get("/category/:categorySlug/:legacyId", getProductByCategoryAndLegacy);
router.get("/:id", getProductByMongoId);
router.post("/", createProduct);
router.patch("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;

