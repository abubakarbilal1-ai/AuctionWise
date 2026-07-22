import { catchAsyncErrors } from "../middlewares/catchAsyncErrors.js";
import ErrorHandler from "../middlewares/error.js";
import { User } from "../models/userSchema.js";
import { v2 as cloudinary } from "cloudinary";
import { generateToken } from "../utils/jwtToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import { sendWhatsApp } from "../utils/sendWhatsApp.js";

export const register = catchAsyncErrors(async (req, res, next) => {
  if (!req.files || Object.keys(req.files).length === 0) {
    return next(new ErrorHandler("Profile Image Required.", 400));
  }

  const { profileImage } = req.files;

  const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
  if (!allowedFormats.includes(profileImage.mimetype)) {
    return next(new ErrorHandler("File format not supported.", 400));
  }

  const {
    userName,
    email,
    password,
    phone,
    address,
    role,
    bankAccountNumber,
    bankAccountName,
    bankName,
    easypaisaAccountNumber,
    paypalEmail,
  } = req.body;

  if (!userName || !email || !phone || !password || !address || !role) {
    return next(new ErrorHandler("Please fill full form.", 400));
  }
  if (role === "Auctioneer") {
    if (!bankAccountName || !bankAccountNumber || !bankName) {
      return next(
        new ErrorHandler("Please provide your full bank details.", 400)
      );
    }
    if (!easypaisaAccountNumber) {
      return next(
        new ErrorHandler("Please provide your easypaisa account number.", 400)
      );
    }
  }
  const isRegistered = await User.findOne({ email });
  if (isRegistered) {
    return next(new ErrorHandler("User already registered.", 400));
  }
  const cloudinaryResponse = await cloudinary.uploader.upload(
    profileImage.tempFilePath,
    {
      folder: "MERN_AUCTION_PLATFORM_USERS",
    }
  );
  if (!cloudinaryResponse || cloudinaryResponse.error) {
    console.error(
      "Cloudinary error:",
      cloudinaryResponse.error || "Unknown cloudinary error."
    );
    return next(
      new ErrorHandler("Failed to upload profile image to cloudinary.", 500)
    );
  }
  const emailOTP = Math.floor(100000 + Math.random() * 900000).toString();
  const phoneOTP = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.create({
    userName,
    email,
    password,
    phone,
    address,
    role,
    profileImage: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    },
    paymentMethods: {
      bankTransfer: {
        bankAccountNumber,
        bankAccountName,
        bankName,
      },
      easypaisa: {
        easypaisaAccountNumber,
      },
      paypal: {
        paypalEmail,
      },
    },
    emailOTP,
    emailOTPExpires: Date.now() + 15 * 60 * 1000,
    phoneOTP,
    phoneOTPExpires: Date.now() + 15 * 60 * 1000,
  });

  try {
    const emailMessage = `Your Email Verification OTP is: ${emailOTP}. It will expire in 15 minutes.`;
    await sendEmail({ email: user.email, subject: "Verify your email", message: emailMessage });
  } catch (error) {
    console.error("Failed to send Email OTP:", error.message);
  }

  try {
    const whatsappMessage = `Welcome to AuctionWise!\n\nYour Phone Verification OTP is: *${phoneOTP}*. It will expire in 15 minutes.`;
    await sendWhatsApp({ phone: user.phone, message: whatsappMessage });
  } catch (error) {
    console.error("Failed to send WhatsApp OTP:", error.message);
  }

  res.status(200).json({
    success: true,
    message: "OTPs sent to email and phone.",
    userId: user._id,
  });
});

export const verifyOTP = catchAsyncErrors(async (req, res, next) => {
  const { userId, emailOTP, phoneOTP } = req.body;
  if (!userId || !emailOTP || !phoneOTP) {
    return next(new ErrorHandler("Please provide User ID and both OTPs.", 400));
  }

  const user = await User.findById(userId);
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  if (user.isVerified) {
    return next(new ErrorHandler("User is already verified.", 400));
  }

  if (user.emailOTP !== emailOTP || user.emailOTPExpires < Date.now()) {
    return next(new ErrorHandler("Invalid or expired Email OTP.", 400));
  }

  if (user.phoneOTP !== phoneOTP || user.phoneOTPExpires < Date.now()) {
    return next(new ErrorHandler("Invalid or expired Phone OTP.", 400));
  }

  user.isVerified = true;
  user.emailOTP = undefined;
  user.emailOTPExpires = undefined;
  user.phoneOTP = undefined;
  user.phoneOTPExpires = undefined;

  await user.save();

  generateToken(user, "Account verified and logged in successfully.", 200, res);
});

export const login = catchAsyncErrors(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new ErrorHandler("Please fill full form."));
  }
  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("Invalid credentials.", 400));
  }
  if (user.isBanned) {
    return next(new ErrorHandler("Your account has been banned by the administrator.", 403));
  }
  const isPasswordMatch = await user.comparePassword(password);
  if (!isPasswordMatch) {
    return next(new ErrorHandler("Invalid credentials.", 400));
  }
  if (!user.isVerified) {
    return next(new ErrorHandler("Account not verified. Please verify your email and phone number.", 401));
  }
  generateToken(user, "Login successfully.", 200, res);
});

export const getProfile = catchAsyncErrors(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const logout = catchAsyncErrors(async (req, res, next) => {
  res
    .status(200)
    .cookie("token", "", {
      expires: new Date(Date.now()),
      httpOnly: true,
    })
    .json({
      success: true,
      message: "Logout Successfully.",
    });
});

export const fetchLeaderboard = catchAsyncErrors(async (req, res, next) => {
  const users = await User.find({ moneySpent: { $gt: 0 } });
  const leaderboard = users.sort((a, b) => b.moneySpent - a.moneySpent);
  res.status(200).json({
    success: true,
    leaderboard,
  });
});

export const updateProfile = catchAsyncErrors(async (req, res, next) => {
  const newUserData = {
    userName: req.body.userName,
    email: req.body.email,
    phone: req.body.phone,
    address: req.body.address,
  };

  if (req.user.role === "Auctioneer") {
    newUserData.paymentMethods = {
      bankTransfer: {
        bankAccountNumber: req.body.bankAccountNumber,
        bankAccountName: req.body.bankAccountName,
        bankName: req.body.bankName,
      },
      easypaisa: {
        easypaisaAccountNumber: req.body.easypaisaAccountNumber,
      },
      paypal: {
        paypalEmail: req.body.paypalEmail,
      },
    };
  }

  if (req.files && req.files.profileImage) {
    const profileImage = req.files.profileImage;
    const allowedFormats = ["image/png", "image/jpeg", "image/webp"];
    if (!allowedFormats.includes(profileImage.mimetype)) {
      return next(new ErrorHandler("File format not supported.", 400));
    }
    const user = await User.findById(req.user._id);
    const profileImageId = user.profileImage.public_id;
    await cloudinary.uploader.destroy(profileImageId);
    const cloudinaryResponse = await cloudinary.uploader.upload(
      profileImage.tempFilePath,
      {
        folder: "MERN_AUCTION_PLATFORM_USERS",
      }
    );
    newUserData.profileImage = {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    };
  }

  const user = await User.findByIdAndUpdate(req.user._id, newUserData, {
    new: true,
    runValidators: true,
    useFindAndModify: false,
  });

  res.status(200).json({
    success: true,
    message: "Profile Updated",
    user,
  });
});

export const forgotPassword = catchAsyncErrors(async (req, res, next) => {
  const { email } = req.body;
  if (!email) {
    return next(new ErrorHandler("Please enter your email address.", 400));
  }
  const user = await User.findOne({ email });
  if (!user) {
    return next(new ErrorHandler("User with this email not found.", 404));
  }

  const emailOTP = Math.floor(100000 + Math.random() * 900000).toString();
  user.emailOTP = emailOTP;
  user.emailOTPExpires = Date.now() + 15 * 60 * 1000;

  await user.save({ validateBeforeSave: false });

  try {
    const emailMessage = `Your Password Reset OTP for AuctionWise is: ${emailOTP}. It will expire in 15 minutes.`;
    await sendEmail({
      email: user.email,
      subject: "Password Reset OTP - AuctionWise",
      message: emailMessage,
    });
  } catch (error) {
    console.error("Failed to send Password Reset Email:", error.message);
  }

  console.log(`[PASSWORD RESET OTP] Email: ${email} | OTP: ${emailOTP}`);

  res.status(200).json({
    success: true,
    message: `Password reset OTP sent to ${email}.`,
    devOTP: emailOTP,
  });
});

export const resetPassword = catchAsyncErrors(async (req, res, next) => {
  const { email, otp, newPassword, confirmPassword } = req.body;
  if (!email || !otp || !newPassword || !confirmPassword) {
    return next(new ErrorHandler("Please fill in all fields.", 400));
  }
  if (newPassword !== confirmPassword) {
    return next(new ErrorHandler("Passwords do not match.", 400));
  }
  if (newPassword.length < 8) {
    return next(new ErrorHandler("Password must be at least 8 characters long.", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }

  if (user.emailOTP !== otp || !user.emailOTPExpires || user.emailOTPExpires < Date.now()) {
    return next(new ErrorHandler("Invalid or expired OTP.", 400));
  }

  user.password = newPassword;
  user.emailOTP = undefined;
  user.emailOTPExpires = undefined;

  await user.save();

  res.status(200).json({
    success: true,
    message: "Password reset successfully. You can now login with your new password.",
  });
});

// Change password while logged in
export const changePassword = catchAsyncErrors(async (req, res, next) => {
  const { currentPassword, newPassword, confirmNewPassword } = req.body;
  if (!currentPassword || !newPassword || !confirmNewPassword) {
    return next(new ErrorHandler("All password fields are required.", 400));
  }
  if (newPassword !== confirmNewPassword) {
    return next(new ErrorHandler("New password and confirm password do not match.", 400));
  }
  if (newPassword.length < 8) {
    return next(new ErrorHandler("New password must be at least 8 characters.", 400));
  }
  const user = await User.findById(req.user._id).select("+password");
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    return next(new ErrorHandler("Current password is incorrect.", 400));
  }
  user.password = newPassword;
  await user.save();
  res.status(200).json({ success: true, message: "Password changed successfully." });
});

// Super Admin: Get all users with full detail
export const getAllUsersDetail = catchAsyncErrors(async (req, res, next) => {
  const users = await User.find({ role: { $ne: "Super Admin" } })
    .select("-password -emailOTP -phoneOTP")
    .sort({ createdAt: -1 });
  res.status(200).json({ success: true, users });
});

// Super Admin: Toggle ban on a user
export const toggleUserBan = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params;
  const user = await User.findById(id);
  if (!user) return next(new ErrorHandler("User not found.", 404));
  if (user.role === "Super Admin") return next(new ErrorHandler("Cannot ban a Super Admin.", 403));
  user.isBanned = !user.isBanned;
  await user.save();
  res.status(200).json({
    success: true,
    message: `User ${user.isBanned ? "banned" : "unbanned"} successfully.`,
    isBanned: user.isBanned,
  });
});

// Toggle Watchlist
export const toggleWatchlist = catchAsyncErrors(async (req, res, next) => {
  const { id } = req.params; // Auction ID
  const user = await User.findById(req.user._id);
  const index = user.watchlist.indexOf(id);
  if (index === -1) {
    user.watchlist.push(id);
  } else {
    user.watchlist.splice(index, 1);
  }
  await user.save();
  res.status(200).json({ success: true, message: index === -1 ? "Added to watchlist" : "Removed from watchlist", watchlist: user.watchlist });
});

// Get Watchlist
export const getWatchlist = catchAsyncErrors(async (req, res, next) => {
  const user = await User.findById(req.user._id).populate("watchlist");
  res.status(200).json({ success: true, watchlist: user.watchlist });
});

