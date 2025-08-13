import { Request, Response } from "express";
import User, { UserType } from "../../models/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { TokenPayload } from "../../types/express";

export const loginUser = async (req: Request, res: Response) => {
  try {
    const { login, password } = req.body;
    if (!login || !password) {
      res
        .status(400)
        .json({ message: "Username or email and password are required" });
      return;
    }

    const user: UserType | null = await User.findOne({
      $or: [{ email: login }, { username: login }],
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      res.status(401).json({ message: "Email or password is incorrect" });
      return;
    }

    if (process.env.JWT_SECRET) {
      const userInfo: TokenPayload = {
        username: user.username,
        userId: user._id.toString(),
      };
      const token = jwt.sign(
        userInfo,
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      res.cookie("token", token, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 3600 * 1000,
      });

      res.status(200).json({
        message: "Logged in successfully",
        user: user,
        data: {
          username: user.username,
          userId: user._id,
          profile_image: user.profile_image,
        },
      });
    } else {
      res.status(401).send("Something went wrong");
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in", error });
  }
};

