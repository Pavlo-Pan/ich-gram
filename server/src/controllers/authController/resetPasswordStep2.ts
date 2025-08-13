import { Request, Response } from "express";
import User from "../../models/userModel";
import bcrypt from "bcrypt";

export const resetPasswordStep2 = async (req: Request, res: Response) => {
  const { password, username, code } = req.body;

  try {
    const user = await User.findOne({ username });

    if (
      !user ||
      !user.resetPasswordCode ||
      !user.resetPasswordExpires ||
      user.resetPasswordExpires < new Date()
    ) {
      res.status(400).json({ message: "Invalid or expired reset code" });
      return;
    }

    const isCodeValid = await bcrypt.compare(code, user.resetPasswordCode);
    if (!isCodeValid) {
      res.status(400).json({ message: "Invalid reset code" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordCode = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({ message: "Password has been successfully reset" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

