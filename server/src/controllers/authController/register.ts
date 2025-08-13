import { Request, Response } from "express";
import User from "../../models/userModel";
import bcrypt from "bcrypt";

export const register = async (req: Request, res: Response) => {
  try {
    const { fullName, username, email, password } = req.body;

    if (!fullName || !username || !email || !password) {
      res.status(400).json({ message: "All fields are required" });
      return;
    }

    const existingUser = await User.findOne({ $or: [{ email }, { username }] });
    if (existingUser) {
      res
        .status(400)
        .json({ message: "User with such username or email already exists" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      full_name: fullName,
      username: username,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    res.status(201).json({ message: "User has been registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

