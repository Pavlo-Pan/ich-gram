import { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../../models/userModel";
import Post from "../../models/postModel";

export const deletePost = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }

    const user = await User.findOne({ username: (req.user as any).username });

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    user.posts = user.posts.filter(
      (p: mongoose.Types.ObjectId) => !p.equals(postId)
    );

    await user.save();

    const post = await Post.deleteOne({ _id: postId });

    if (post.deletedCount === 0) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting a post: ", error);
    res.status(500).json({ message: "Error deleting post" });
  }
};

