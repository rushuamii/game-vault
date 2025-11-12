// routes/userRouter.js (Updated for Security)
import express from "express";
import upload from "../middleware/multer.js";
import {
  loginuser,
  registeruser,
  adiminlogin,
  verifyEmail,
  getAllUsers,
  getProfile,
  uploadAvatar,
} from "../controllers/userController.js";
// Assuming this is your JWT verification middleware
import authuser from "../middleware/auth.js"; 

const userRouter = express.Router();

// --- Public Routes (No authuser middleware) ---
userRouter.post("/register", registeruser);
userRouter.post("/login", loginuser);
userRouter.post("/admin/login", adiminlogin);
userRouter.get("/verify/:token", verifyEmail);


// --- Protected Routes (authuser middleware applied) ---

// 🛡️ Admin Dashboard access must be restricted
userRouter.get("/", authuser, getAllUsers); 

// 🛡️ Get own profile requires authentication
userRouter.get("/me", authuser, getProfile); 

// 🛡️ Upload avatar requires authentication
userRouter.put("/avatar", authuser, upload.single("avatar"), uploadAvatar);

export default userRouter;