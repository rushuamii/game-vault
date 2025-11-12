import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    rank: { type: String, required: true }, // String type for ranks like "Gold IV", "Platinum 1"
    region: { type: String, required: true },
    price: { type: Number, required: true },
    thumbnail: { type: String, required: true }, // Cloudinary URL
    status: { type: String, default: "active", enum: ["active", "sold"] }, // Status with validation
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
