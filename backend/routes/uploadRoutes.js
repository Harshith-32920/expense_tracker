import express from "express";
import upload from "../middleware/uploadmiddleware.js";

const router = express.Router();

router.post("/image", upload.single("image"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No image uploaded" });
  }

  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(200).json({
    message: "Image uploaded successfully",
    imageurl: imageUrl,
  });
});

export default router;
