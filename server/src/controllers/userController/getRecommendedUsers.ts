import { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../../models/userModel";

export const getRecommendedUsers = async (req: Request, res: Response) => {
  try {
    const me = await User.findById((req.user as any).userId).select(
      "followings"
    );
    if (!me) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    const followingIds = (me.followings as mongoose.Types.ObjectId[]).map((id) =>
      id.toString()
    );

    const secondDegree = await User.find({
      _id: { $in: followingIds },
    }).select("followings");

    const scores: Record<string, number> = {};

    secondDegree.forEach((u) => {
      (u.followings as mongoose.Types.ObjectId[]).forEach((fid) => {
        const fidStr = fid.toString();
        if (fidStr !== me._id.toString() && !followingIds.includes(fidStr)) {
          scores[fidStr] = (scores[fidStr] || 0) + 1;
        }
      });
    });

    const sortedIds = Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id]) => id);

    if (sortedIds.length === 0) {
      const randomUsers = await User.find({
        _id: { $ne: me._id, $nin: followingIds },
      })
        .limit(3)
        .select("username full_name profile_image");
      res.status(200).json(randomUsers);
      return;
    }

    const recommended = await User.find({ _id: { $in: sortedIds } })
      .select("username full_name profile_image")
      .lean();

    recommended.sort(
      (a, b) =>
        sortedIds.indexOf(a._id.toString()) - sortedIds.indexOf(b._id.toString())
    );

    res.status(200).json(recommended);
  } catch (error) {
    console.error("Error fetching user recommendations: ", error);
    res
      .status(500)
      .json({ message: "Error fetching user recommendations" });
  }
};

