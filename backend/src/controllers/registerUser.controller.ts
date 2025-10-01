import User from "../models/user.model.js";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import {
  ValidationError,
  ConflictError,
  AuthenticationError,
  InternalServerError,
} from "../utils/errors.js";
import { asyncHandler } from "../middleware/errorHandler.middleware.js";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

const RegisterUser = asyncHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { full_name, email, password } = req.body;

    if (!full_name || !email || !password) {
      throw new ValidationError("All fields are required");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new ConflictError("User already exists");
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = new User({
      name: full_name,
      email,
      passwordHash,
    });

    await newUser.save();

    res.status(201).json({
      status: "success",
      message: "User registered successfully",
      data: {
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
        },
      },
    });
  }
);

const LoginUser = asyncHandler(
  async (req: Request, res: Response, _next: NextFunction) => {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ValidationError("All fields are required");
    }

    const user = await User.findOne({ email });
    if (!user) {
      throw new AuthenticationError("Invalid credentials");
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AuthenticationError("Invalid credentials");
    }

    const token = jwt.sign({ id: user._id }, JWT_SECRET as string, {
      expiresIn: "1d",
    });

    res.status(200).json({
      status: "success",
      message: "Login successful",
      data: {
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },
      },
    });
  }
);

export default { RegisterUser, LoginUser };
