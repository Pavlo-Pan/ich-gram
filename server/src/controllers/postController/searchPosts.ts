import { Request, Response } from "express";
import Post from "../../models/postModel";

export const searchPosts = async (_req: Request, res: Response) => {
  try {
    const posts = await Post.find().select(
      "-author -comments -likes -like_count -createdAt"
    );
    res.status(200).json(posts);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

