import { Request, Response } from "express";
import mongoose from "mongoose";

export const unfollowUser = async (req: Request, res: Response) => {
  try {
    const user = (req as any).targetUser;
    const me = (req as any).me;
    const followed = (req as any).followed;

    if (!followed) {
      res.status(404).json({ message: "Following not found" });
      return;
    }

    user.followers = user.followers.filter(
      (f: mongoose.Types.ObjectId) => !f._id.equals(me._id)
    );
    me.followings = me.followings.filter(
      (f: mongoose.Types.ObjectId) => !f._id.equals(user._id)
    );
    await me.save();
    await user.save();
    res.status(200).json({
      _id: user._id,
      profile_image: user.profile_image,
      username: user.username,
    });
  } catch (error) {
    console.error("Error deleting following: ", error);
    res.status(500).json({ message: "Error deleting following" });
  }
};

