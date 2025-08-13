import { Request, Response } from "express";
import Post from "../../models/postModel";

export const getRandomPosts = async (req: Request, res: Response) => {
  try {
    const { count } = req.query || 10;
    const countNumber = Number(count);

    const posts = await Post.aggregate([
      { $match: { author: { $ne: (req as any).user.userId } } },
      { $sample: { size: countNumber } },
      {
        $project: {
          author: 0,
          comments: 0,
          likes: 0,
          createdAt: 0,
          content: 0,
          like_count: 0,
        },
      },
    ]);

    res.status(200).json(posts);
  } catch (error) {
    console.error("Error getting posts: ", error);
    res.status(500).json({ message: "Error getting posts" });
  }
};

