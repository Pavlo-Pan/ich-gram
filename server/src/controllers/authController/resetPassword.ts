import { Request, Response } from "express";
import User from "../../models/userModel";
import bcrypt from "bcrypt";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "Gmail",
  auth: {
    user: process.env.GMAIL,
    pass: process.env.GMAILPASS,
  },
});

export const resetPassword = async (req: Request, res: Response) => {
  const { emailOrUsername } = req.body;
  try {
    const user = await User.findOne({
      $or: [{ email: emailOrUsername }, { username: emailOrUsername }],
    });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedCode = await bcrypt.hash(resetCode, 10);

    user.resetPasswordCode = hashedCode;
    user.resetPasswordExpires = new Date(Date.now() + 3600000); // 1 hour
    await user.save();

    const mailOptions = {
      from: process.env.GMAIL,
      to: user.email,
      subject: "Password Reset Code",
      html: `
          <p>Your password reset code is <b>${resetCode}</b>.</p>
          <p>This code will expire in 1 hour.</p>
        `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: "Reset code sent", username: user.username });
  } catch (error) {
    console.error(error);
    res.status(500).json({ json: "Internal Server Error" });
  }
};

