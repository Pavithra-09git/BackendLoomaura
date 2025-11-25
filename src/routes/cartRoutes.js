import { Router } from "express";
import {
  addCartItem,
  deleteCartItem,
  getCartItems,
  updateCartItem,
} from "../controllers/cartController.js";

const router = Router();

router.get("/", getCartItems);
router.post("/", addCartItem);
router.patch("/:id", updateCartItem);
router.delete("/:id", deleteCartItem);

export default router;

