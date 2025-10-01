import { Response, NextFunction } from "express";
import User from "../models/user.model.js";
import { ValidationError, NotFoundError } from "../utils/errors.js";
import { asyncHandler } from "../middleware/errorHandler.middleware.js";
import { AuthRequest } from "../middleware/auth.middleware.js";

const getProfile = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const user = req.user;

    res.status(200).json({
      status: "success",
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      },
    });
  }
);

const updateProfile = asyncHandler(
  async (req: AuthRequest, res: Response, _next: NextFunction) => {
    const { name, email } = req.body;
    const userId = req.user._id;

    if (!name && !email) {
      throw new ValidationError(
        "At least one field (name or email) is required"
      );
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (email) {
      // Check if email is already taken by another user
      const existingUser = await User.findOne({ email, _id: { $ne: userId } });
      if (existingUser) {
        throw new ValidationError("Email is already in use");
      }
      updateData.email = email;
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      throw new NotFoundError("User not found");
    }

    res.status(200).json({
      status: "success",
      message: "Profile updated successfully",
      data: {
        user: {
          id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          updatedAt: updatedUser.updatedAt,
        },
      },
    });
  }
);

export default { getProfile, updateProfile };
