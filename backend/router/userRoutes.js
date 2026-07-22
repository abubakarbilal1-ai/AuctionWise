import express from "express";
import {
  fetchLeaderboard,
  forgotPassword,
  getProfile,
  login,
  logout,
  register,
  resetPassword,
  updateProfile,
  verifyOTP,
  changePassword,
} from "../controllers/userController.js";
import { isAuthenticated } from "../middlewares/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify-otp", verifyOTP);
router.post("/login", login);
router.post("/password/forgot", forgotPassword);
router.post("/password/reset", resetPassword);
router.put("/password/change", isAuthenticated, changePassword);
router.get("/me", isAuthenticated, getProfile);
router.get("/logout", isAuthenticated, logout);
router.get("/leaderboard", fetchLeaderboard);
router.put("/update/profile", isAuthenticated, updateProfile);

// Watchlist routes
import { toggleWatchlist, getWatchlist } from "../controllers/userController.js";
router.post("/watchlist/toggle/:id", isAuthenticated, toggleWatchlist);
router.get("/watchlist", isAuthenticated, getWatchlist);

export default router;
