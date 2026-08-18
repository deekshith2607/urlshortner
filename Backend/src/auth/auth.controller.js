import redis from "../config/redis.js";
import {
  createAccessToken,
  createRefreshToken,
} from "./auth.utils.js";
import userModel from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

// ===============================
// REGISTER
// ===============================

const registerController = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // Check if user already exists
    const isExists = await userModel.findOne({ email });

    if (isExists) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const user = await userModel.create({
      name,
      email,
      passwordHash,
    });

    return res.status(201).json({
      message: "User created successfully",
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Register error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// ===============================
// LOGIN
// ===============================

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
        success: false,
      });
    }

    // Find user
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.passwordHash
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
        success: false,
      });
    }

    // Create tokens
    const accessToken = await createAccessToken(user);
    const refreshToken = await createRefreshToken(user);

    // Store refresh token in Redis
    await redis.set(
      `refresh:${user._id}`,
      refreshToken,
      {
        EX: 7 * 24 * 60 * 60,
      }
    );

    // Store refresh token in HttpOnly cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Send response
    return res.status(200).json({
      message: "Login successful",
      success: true,
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// ===============================
// LOGOUT
// ===============================

const logoutController = async (req, res) => {
  try {
    const userId = req.userId;

    const authHeader = req.headers.authorization;

    // Check Authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
      });
    }

    // Extract access token
    const accessToken = authHeader.split(" ")[1];

    if (!accessToken) {
      return res.status(401).json({
        message: "Unauthorized",
        success: false,
      });
    }

    // Decode token to find remaining lifetime
    const decoded = jwt.decode(accessToken);

    let expiresIn = 15 * 60;

    if (decoded?.exp) {
      const remainingTime = decoded.exp - Math.floor(Date.now() / 1000);

      if (remainingTime > 0) {
        expiresIn = remainingTime;
      }
    }

    // Delete refresh token from Redis
    await redis.del(`refresh:${userId}`);

    // Blacklist current access token
    await redis.set(
      `blacklist:access:${accessToken}`,
      "true",
      {
        EX: expiresIn,
      }
    );

    // Clear refresh token cookie
    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({
      message: "Logout successful",
      success: true,
    });
  } catch (error) {
    console.error("Logout error:", error);

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

// ===============================
// REFRESH TOKEN
// ===============================

const refreshTokenController = async (req, res) => {
  try {
    // Get refresh token from cookie
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token missing",
        success: false,
      });
    }

    // ===============================
    // 1. Verify refresh token
    // ===============================

    const tokenData = jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET
    );

    // ===============================
    // 2. Get user ID
    // ===============================

    const userId = tokenData.id;

    if (!userId) {
      return res.status(401).json({
        message: "Invalid refresh token",
        success: false,
      });
    }

    // ===============================
    // 3. Get stored refresh token
    // ===============================

    const storedRefreshToken = await redis.get(
      `refresh:${userId}`
    );

    if (!storedRefreshToken) {
      return res.status(401).json({
        message: "Refresh token expired or revoked",
        success: false,
      });
    }

    // ===============================
    // 4. Compare refresh tokens
    // ===============================

    if (storedRefreshToken !== refreshToken) {
      return res.status(401).json({
        message: "Invalid refresh token",
        success: false,
      });
    }

    // ===============================
    // 5. Create new tokens
    // ===============================

    const newAccessToken = await createAccessToken({
      _id: userId,
    });

    const newRefreshToken = await createRefreshToken({
      _id: userId,
    });

    // ===============================
    // 6. Replace refresh token in Redis
    // ===============================

    await redis.set(
      `refresh:${userId}`,
      newRefreshToken,
      {
        EX: 7 * 24 * 60 * 60,
      }
    );

    // ===============================
    // 7. Replace refresh token cookie
    // ===============================

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // ===============================
    // 8. Send new access token
    // ===============================

    return res.status(200).json({
      message: "Access token refreshed successfully",
      success: true,
      accessToken: newAccessToken,
    });
  } catch (error) {
    console.error("Refresh token error:", error);

    // Refresh token expired
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        message: "Refresh token expired",
        success: false,
      });
    }

    // Invalid JWT
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        message: "Invalid refresh token",
        success: false,
      });
    }

    return res.status(500).json({
      message: "Internal server error",
      success: false,
    });
  }
};

export {
  registerController,
  loginController,
  logoutController,
  refreshTokenController,
};