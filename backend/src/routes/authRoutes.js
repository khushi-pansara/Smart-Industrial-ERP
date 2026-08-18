const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const { login, register, forgotPassword, getMe } = require("../controllers/authController");
const { protect } = require("../middleware/auth");

// Multer config for employee photo uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `photo-${Date.now()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed."), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

router.post("/login", login);
router.post("/register", upload.single("photo"), register);
router.post("/forgot-password", forgotPassword);
router.get("/me", protect, getMe);

module.exports = router;
