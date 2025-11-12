import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    // --- Registration Required Fields ---
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    
    // --- Optional Profile Fields (Added for Profile Update) ---
    phone: { type: String, default: "" }, // Optional field for profile details
    address: { type: String, default: "" }, // Optional field for profile details

    // --- Core Account Fields ---
    // Profile avatar URL
    avatar: { type: String, default: "" },
    // Flag to track if the email has been confirmed
    verified: { type: Boolean, default: false },
    // Token stored temporarily for verification
    verificationToken: String,
  },
  { minimize: false, timestamps: true }
);

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;
