import validator from "validator";
import userModel from "../Models/authModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Get all users (for admin dashboard)
export const getAllUsers = async (req, res) => {
  try {
    const users = await userModel.find(
      {},
      "_id name email verified createdAt updatedAt"
    );
    // Optionally add role/status if you have those fields
    // For now, set role as 'user' and status as 'active' if verified, else 'pending'
    const mapped = users.map((u) => ({
      id: u._id,
      name: u.name,
      email: u.email,
      role: "user",
      status: u.verified ? "active" : "pending",
      createdAt: u.createdAt,
      updatedAt: u.updatedAt,
    }));
    res.json({ success: true, users: mapped });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🔐 Create login token (User is logged in for 7 days)
const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// 🔐 Create verification token (Link is valid for 1 day)
const createVerificationToken = (email) => {
  return jwt.sign({ email }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// 📧 Send email function using Nodemailer
const sendVerificationEmail = async (email, token) => {
  // ⚠️ Configure your Gmail credentials in the .env file
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // Your email address
      pass: process.env.EMAIL_PASS, // Your App Password (not your regular password)
    },
  });

  // The link the user clicks to verify
  const verifyLink = `${process.env.CLIENT_URL}/verify/${token}`;

  const mailOptions = {
    from: `"Your App Name" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Verify your email address",
    html: `
            <h2>Welcome!</h2>
            <p>Please verify your email address by clicking the link below:</p>
            <a href="${verifyLink}" target="_blank">Verify Account</a>
            <p>If you did not request this, please ignore this email.</p>
        `,
  };

  await transporter.sendMail(mailOptions);
};

// 🧠 User Registration Controller
export const registeruser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check existing user
    const exists = await userModel.findOne({ email });
    if (exists)
      return res.json({ success: false, message: "User already exists" });

    // Validate inputs
    if (!validator.isEmail(email))
      return res.json({ success: false, message: "Invalid email" });
    if (password.length < 8)
      return res.json({
        success: false,
        message: "Password must be at least 8 characters",
      });

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create verification token
    const verificationToken = createVerificationToken(email);

    // Save user (unverified)
    const newUser = new userModel({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      verified: false,
    });
    await newUser.save();

    // Send verification email
    await sendVerificationEmail(email, verificationToken);

    res.json({
      success: true,
      message:
        "Registration successful! Please check your email to verify your account.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🧠 User Login Controller
export const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User doesn't exist" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.json({ success: false, message: "Invalid credentials" });
    }

    // ⚠️ Check if email verified after successful password match
    if (!user.verified) {
      return res.json({
        success: false,
        message: "Please verify your email before logging in",
      });
    }

    const token = createToken(user._id);
    res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// ✅ Verify Email Controller
export const verifyEmail = async (req, res) => {
  try {
    const { token } = req.params;

    // 1. Decode and verify the JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 2. Find the user based on the email encoded in the token
    const user = await userModel.findOne({ email: decoded.email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // 3. Check if already verified
    if (user.verified) {
      // OPTIONAL: If already verified, you can still return a token here if needed
      const loginToken = createToken(user._id); // Generate a token
      return res.json({
        success: true,
        message: "Email already verified!",
        token: loginToken,
      });
    }

    // 4. Update the user's status in the database
    user.verified = true;
    user.verificationToken = null; // Clear the token field
    await user.save();

    // ** 🔑 NEW STEP 5: Generate the Login Token **
    const loginToken = createToken(user._id);

    // ** 6. Respond with success AND the login token **
    res.json({
      success: true,
      message: "Email verified successfully! You are now logged in.",
      token: loginToken, // <-- Send the token to the frontend
    });
  } catch (error) {
    console.error(error);
    if (error.name === "TokenExpiredError") {
      return res.json({
        success: false,
        message: "Verification link expired.",
      });
    }
    res.json({ success: false, message: "Invalid verification link." });
  }
};

// Get current user profile
export const getProfile = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;
    const user = await userModel
      .findById(userId)
      .select("-password -verificationToken");
    if (!user)
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    res.json({ success: true, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching profile" });
  }
};

// Upload or update profile avatar
export const uploadAvatar = async (req, res) => {
  try {
    const userId = req.userId || req.body.userId;

    if (!req.file)
      return res
        .status(400)
        .json({ success: false, message: "No file uploaded" });

    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "avatars",
    });
    // remove local file
    fs.unlinkSync(req.file.path);

    const updated = await userModel
      .findByIdAndUpdate(
        userId,
        { avatar: uploadResult.secure_url },
        { new: true }
      )
      .select("-password -verificationToken");

    res.json({ success: true, user: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error uploading avatar" });
  }
};
// 👑 Admin Login Controller (Note: This is insecure as it stores credentials in .env)
export const adiminlogin = (req, res) => {
  try {
    const { email, password } = req.body;

    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      const token = jwt.sign({ email }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });
      res.json({ success: true, token });
    } else {
      res.json({ success: false, message: "Invalid admin credentials" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
