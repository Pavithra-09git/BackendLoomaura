import express from "express";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

import { connectDB } from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import { ensureSeedData } from "./utils/seed.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from server directory (one level up from src)
dotenv.config({ path: join(__dirname, "../.env") });

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());
app.use(morgan("dev"));



app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    message: err.message || "Unexpected error",
  });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

const startServer = async () => {
  try {
    if (!MONGODB_URI) {
      console.error("❌ MONGODB_URI is not set in .env file");
      process.exit(1);
    }

    console.log("🔄 Connecting to MongoDB...");
    await connectDB(MONGODB_URI);
    
    console.log("🔄 Seeding initial data...");
    const seedResult = await ensureSeedData();
    if (seedResult.inserted) {
      console.log(`🌱 Seeded ${seedResult.inserted} initial products`);
    }

    app.listen(PORT, () => {
      console.log(`🚀 API server ready on http://localhost:${PORT}`);
  
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error.message);
    console.error(error);
    process.exit(1);
  }
};

startServer();

