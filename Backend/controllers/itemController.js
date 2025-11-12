import Item from "../Models/itemModel.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Create Item
export const createItem = async (req, res) => {
  try {
    const { title, rank, region, price, status } = req.body;

    if (!req.file)
      return res.status(400).json({ message: "Thumbnail is required" });

    // Upload image to Cloudinary
    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "items",
    });

    // Remove file from local after upload
    fs.unlinkSync(req.file.path);

    const item = await Item.create({
      title,
      rank,
      region,
      price,
      status,
      thumbnail: uploadResult.secure_url,
    });

    res.status(201).json({ success: true, item });
  } catch (err) {
    console.error(err);
    // In development, return the error message and stack to help debugging.
    if (process.env.NODE_ENV !== "production") {
      return res
        .status(500)
        .json({ success: false, message: err.message, stack: err.stack });
    }
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// Get All Items
export const getItems = async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, items });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching items" });
  }
};

// Get single item by ID
export const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await Item.findById(id);
    if (!item)
      return res
        .status(404)
        .json({ success: false, message: "Item not found" });
    res.status(200).json({ success: true, item });
  } catch (err) {
    console.error(err);
    // handle invalid ObjectId or other errors
    if (err.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, message: "Invalid item id" });
    }
    res.status(500).json({ success: false, message: "Error fetching item" });
  }
};
