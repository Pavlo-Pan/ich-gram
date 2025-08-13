import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../../models/userModel";

export const getAuthenticatedUser = async (req: Request, res: Response) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      res.status(401).json({ message: "Token is invalid or expired" });
      return;
    }

    const decoded = jwt.verify(token, (process.env as any).JWT_SECRET);

    const user = await User.findOne({ username: (decoded as any).username })
      .select("-password -notifiations")
      .populate("search", "username profile_image");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const modifiedUser = {
      ...user.toObject(),
      isOwner: true,
      isFollowedByOwner: false,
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

