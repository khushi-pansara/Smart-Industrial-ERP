const User = require("../models/User");
const AccessRequest = require("../models/AccessRequest");
const generateToken = require("../utils/generateToken");
const path = require("path");

/**
 * POST /api/auth/login
 * Login with username and password. Returns JWT token.
 */
const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required.",
      });
    }

    // Find user and explicitly select password (it's excluded by default)
    const user = await User.findOne({ username: username.toLowerCase() }).select(
      "+password"
    );

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password.",
      });
    }

    if (!user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Your account has been deactivated. Contact your administrator.",
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password.",
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        companyCode: user.companyCode,
        photo: user.photo,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/register
 * Submit a request-access form. Creates an AccessRequest (pending admin approval).
 */
const register = async (req, res, next) => {
  try {
    const { fullName, email, companyAccessCode, phone, password, confirmPassword } =
      req.body;

    if (!fullName || !email || !companyAccessCode || !password) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, company access code, and password are required.",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    // Check for existing pending request with same email
    const existing = await AccessRequest.findOne({
      email: email.toLowerCase(),
      status: "Pending",
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "An access request with this email is already pending review.",
      });
    }

    // Photo path if uploaded
    let photoPath = "";
    if (req.file) {
      photoPath = `/uploads/${req.file.filename}`;
    }

    const accessRequest = await AccessRequest.create({
      fullName,
      email: email.toLowerCase(),
      phone,
      companyAccessCode,
      password,
      photo: photoPath,
    });

    res.status(201).json({
      success: true,
      message:
        "Your access request has been submitted. Your company admin will review and approve it.",
      requestId: accessRequest._id,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/auth/forgot-password
 * Request a password reset. In development, logs the reset instructions.
 * In production, would send an email.
 */
const forgotPassword = async (req, res, next) => {
  try {
    const { identifier } = req.body;

    if (!identifier) {
      return res.status(400).json({
        success: false,
        message: "Email or username is required.",
      });
    }

    // Find user by email or username
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { username: identifier.toLowerCase() },
      ],
    });

    // Always return success to prevent user enumeration
    if (!user) {
      return res.status(200).json({
        success: true,
        message:
          "If an account with that email or username exists, password reset instructions have been sent.",
      });
    }

    // In a real app: generate a reset token, save it, send email.
    // For development: just log it.
    console.log(`[Password Reset] User: ${user.username} (${user.email})`);
    console.log(`[Password Reset] Contact admin to reset password.`);

    res.status(200).json({
      success: true,
      message:
        "Password reset instructions have been sent to your registered email.",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/auth/me
 * Get the currently logged-in user's profile.
 */
const getMe = async (req, res, next) => {
  try {
    // req.user is set by the protect middleware
    res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        fullName: req.user.fullName,
        username: req.user.username,
        email: req.user.email,
        role: req.user.role,
        companyCode: req.user.companyCode,
        photo: req.user.photo,
        phone: req.user.phone,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, register, forgotPassword, getMe };
