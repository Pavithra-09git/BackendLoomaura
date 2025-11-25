# LoomAura Backend API

Express.js + MongoDB backend server for the LoomAura e-commerce platform.

## 📁 Structure

```
server/
├── src/
│   ├── config/          # Configuration files
│   │   └── db.js       # MongoDB connection
│   ├── models/         # Mongoose models
│   │   ├── Product.js
│   │   ├── CartItem.js
│   │   └── WishlistItem.js
│   ├── routes/         # API route definitions
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── wishlistRoutes.js
│   ├── controllers/    # Route handlers
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── wishlistController.js
│   ├── utils/          # Utility functions
│   │   └── seed.js     # Database seeding
│   ├── data/           # Seed data
│   │   └── products.js
│   └── index.js        # Server entry point
├── .env                # Environment variables (create this)
└── package.json        # Dependencies
```

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Create `.env` file:**
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_string
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or on Windows, double-click `start-server.bat`

4. **You should see:**
   - `🔄 Connecting to MongoDB...`
   - `✅ MongoDB connected`
   - `🚀 API server ready on http://localhost:5000`

## 📡 API Endpoints

### Products
- `GET /api/products` - List all products
- `GET /api/products/category/:categorySlug/:legacyId` - Get product by category
- `GET /api/products/:id` - Get product by MongoDB ID
- `POST /api/products` - Create product
- `PATCH /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Cart
- `GET /api/cart?userId=:userId` - Get cart items
- `POST /api/cart` - Add item to cart
- `PATCH /api/cart/:id` - Update cart item quantity
- `DELETE /api/cart/:id` - Remove from cart

### Wishlist
- `GET /api/wishlist?userId=:userId` - Get wishlist items
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

### Health Check
- `GET /api/health` - Server health status

## 🔧 Development

```bash
# Start server
npm start

# Or use dev script (same as start)
npm run dev
```

## 🗄️ Database

The server uses MongoDB with Mongoose ODM. Models are defined in `src/models/`.

On first run, the server will automatically seed the database with initial product data.

## 🔒 Environment Variables

Required in `server/.env`:
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string

## 🐛 Troubleshooting

### Server won't start?

1. **Check MongoDB connection:**
   - Verify `MONGODB_URI` in `.env` is correct
   - Ensure MongoDB Atlas allows connections from your IP

2. **Port already in use:**
   ```bash
   # Windows
   netstat -ano | findstr :5000
   
   # Change PORT in .env or kill the process
   ```

3. **Missing dependencies:**
   ```bash
   npm install
   ```

4. **Check console output:**
   - Look for error messages when starting the server
   - MongoDB connection errors will be displayed

## 📦 Dependencies

- `express` - Web framework
- `mongoose` - MongoDB ODM
- `cors` - CORS middleware
- `dotenv` - Environment variables
- `morgan` - HTTP request logger

## 🔐 Security Notes

- CORS is currently set to allow all origins (`*`)
- No authentication implemented (uses demo user ID)
- For production, add proper authentication and restrict CORS

