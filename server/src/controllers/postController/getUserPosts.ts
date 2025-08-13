import { Request, Response } from "express";
import User from "../../models/userModel";
import Post from "../../models/postModel";

export const getUserPosts = async (req: Request, res: Response) => {
  const { username } = req.params;

  if (!username) {
    res.status(400).json({ message: "Username is required" });
    return;
  }

  const user = await User.findOne({ username });

  if (!user) {
    res.status(404).json({ message: "User not found" });
    return;
  }

  try {
    const posts = await Post.find({ author: user._id }).select(
      "-author -comments -likes -like_count -content -createdAt"
    );
    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts", error });
  }
};

