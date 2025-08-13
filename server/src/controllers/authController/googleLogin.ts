import { Request, Response } from "express";
import User from "../../models/userModel";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { OAuth2Client } from "google-auth-library";

const oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const googleLogin = async (req: Request, res: Response) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      res.status(400).json({ message: "Credential is required" });
      return;
    }

    const ticket = await oauthClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    if (!payload || !payload.email) {
      res.status(401).json({ message: "Invalid Google token" });
      return;
    }

    let user = await User.findOne({ email: payload.email });

    if (!user) {
      let usernameBase = payload.email.split("@")[0];
      let username = usernameBase;
      let existing = await User.findOne({ username });
      while (existing) {
        username = `${usernameBase}${Math.floor(Math.random() * 10000)}`;
        existing = await User.findOne({ username });
      }

      const randomPassword = crypto.randomBytes(16).toString("hex");
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      user = new User({
        full_name: payload.name || username,
        username,
        email: payload.email,
        password: hashedPassword,
      });
      await user.save();
    }

    if (!process.env.JWT_SECRET) {
      res.status(500).json({ message: "JWT secret not configured" });
      return;
    }

    const token = jwt.sign(
      { username: user.username, userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 3600 * 1000,
    });

    res.status(200).json({
      message: "Logged in with Google successfully",
      user: user,
      data: {
        username: user.username,
        userId: user._id,
        profile_image: user.profile_image,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in with Google" });
  }
};

