import { Request, Response } from "express";
import User from "../../models/userModel";

export const addUserToSearch = async (req: Request, res: Response) => {
  try {
    const { username } = req.body;
    if (!username || !req.user) {
      res.status(400).json({ message: "Users must be provided" });
      return;
    }
    const user = await User.findById(req.user.userId);
    const searchedUser = await User.findOne({ username });
    if (!user || !searchedUser) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    user.search.push(searchedUser._id);
    await user.save();
    res.status(200).json({ message: "User added to search successfully" });
  } catch (error) {
    console.error("Error adding user to search");
    res.status(500).json({ message: "Error adding user to search results" });
  }
};

