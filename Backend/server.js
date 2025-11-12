import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/database.js";
import userRouter from "./routers/userRouter.js";
import { getAllUsers } from "./controllers/userController.js";
import itemRoutes from "./routers/itemRouter.js";
import profilerouter from "./routers/profileRouter.js";

const app = express();
const port = 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Database
connectDB();

// Routes
app.use("/api/auth", userRouter);
app.use("/api/items", itemRoutes);
app.use('/api/profile', profilerouter); 

// Expose users list at /api/users for admin dashboard
app.get("/api/users", getAllUsers);

// Test route
app.get("/", (req, res) => {
  res.send("API working");
});

// Server start
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
