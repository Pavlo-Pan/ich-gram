import { Request, Response } from "express";
import User from "../../models/userModel";

export const searchUsers = async (_req: Request, res: Response) => {
  try {
    const users = await User.find({}, "username profile_image");
    res.status(200).json(users);
  } catch (error) {
    console.error("Error searching users: ", error);
    res.status(500).json({ message: "Error searching users" });
  }
};

