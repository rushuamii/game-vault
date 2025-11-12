import express from "express";
import upload from "../middleware/multer.js";
import {
  createItem,
  getItems,
  getItemById,
} from "../controllers/itemController.js";

const router = express.Router();

router.post("/add", upload.single("thumbnail"), createItem);
router.get("/:id", getItemById);
router.get("/", getItems);

export default router;
