import { Request, Response } from "express";
import User from "../../models/userModel";

export const getUserProfile = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;

    if (!username) {
      res.status(400).json("Username is required");
      return;
    }

    const user = await User.findOne({ username })
      .select("-password")
      .select("-notifications -search");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const owner = await User.findOne({ username: (req.user as any).username });

    if (!owner) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const isOwner = user.username === (req.user as any).username;
    const isFollowedByOwner = owner.followings.some(
      (f) => f.toString() === user._id.toString()
    );

    const modifiedUser = {
      ...user.toObject(),
      isOwner,
      isFollowedByOwner,
      post_count: user.posts.length,
      followings_count: user.followings.length,
      followers_count: user.followers.length,
    };

    res.status(200).json(modifiedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching user profile", error });
  }
};

