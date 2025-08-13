import { Request, Response } from "express";
import User from "../../models/userModel";
import Post from "../../models/postModel";

export const getFollowedPosts = async (req: Request, res: Response) => {
  try {
    const username = (req.user as any).username as string;
    const limit = 4;
    const page: number | null = parseInt(req.query.page as string) || 1;

    const user = await User.findOne({ username }).select("followings");

    if (!user) {
      res.status(404).send("User not found");
      return;
    }

    const posts = await Post.find({
      author: {
        $in: user.followings,
      },
    })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .select(
        "-author -comments -likes -like_count -content -image -createdAt"
      );

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

