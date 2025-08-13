import { Request, Response } from "express";
import bcrypt from "bcrypt";
import { OAuth2Client } from "google-auth-library";
import User from "../../models/userModel";

const oauthClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const requestDeleteAccount = async (req: Request, res: Response) => {
  try {
    const { password, credential } = req.body;
    const user = await User.findById((req.user as any).userId);

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    if (user.deleteAt && user.deleteAt > new Date()) {
      res.status(400).json({ message: "Deletion already scheduled" });
      return;
    }

    if (password) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        res.status(401).json({ message: "Password is incorrect" });
        return;
      }
    } else if (credential) {
      const ticket = await oauthClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
      const payload = ticket.getPayload();
      if (!payload || payload.email !== user.email) {
        res.status(401).json({ message: "Invalid Google credential" });
        return;
      }
    } else {
      res
        .status(400)
        .json({ message: "Password or Google credential is required" });
      return;
    }

    const deleteAt = new Date(Date.now() + 2 * 60 * 60 * 1000);
    user.deleteAt = deleteAt;
    await user.save();

    res
      .status(200)
      .json({ message: "Account scheduled for deletion", deleteAt });
  } catch (error) {
    console.error("Error scheduling account deletion: ", error);
    res
      .status(500)
      .json({ message: "Error scheduling account deletion" });
  }
};

