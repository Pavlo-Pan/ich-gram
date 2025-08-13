import { Request, Response } from "express";
import Post from "../../models/postModel";

export const updatePost = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      res.status(400).json({ message: "postId is requied" });
      return;
    }
    const post = await Post.findById(postId);
    const { content } = req.body;
    if (!content) {
      res.status(400).json({ message: "Content is required" });
    }
    (post as any).content = content;
    await (post as any).save();
    res.status(200).json(post);
  } catch (error) {
    console.error("Error updating a post: ", error);
    res.status(500).json({ message: "Error updating post" });
  }
};

