import { Request, Response } from "express";
import User from "../../models/userModel";
import jwt from "jsonwebtoken";

export const refreshToken = async (req: Request, res: Response) => {
  try {
    const user = await User.findOne({ username: (req.user as any).username });
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    if (process.env.JWT_SECRET) {
      const newToken = jwt.sign(
        { userId: user._id.toString(), username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      res.cookie("token", newToken, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 3600 * 1000,
      });

      res.status(200).json({ message: "Token refreshed successfully" });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error refreshing token", error });
  }
};

