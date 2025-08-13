import { Request, Response } from "express";
import Post from "../../models/postModel";
import Comment from "../../models/commentModel";

export const getPostComments = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;

    if (!postId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }

    const post = await Post.findById(postId)
      .select("comments")
      .populate({
        path: "comments",
        options: { sort: { createdAt: -1 } },
        populate: [
          {
            path: "author",
            select: "profile_image username",
          },
          {
            path: "likes",
            select: "user",
          },
        ],
      });

    const modifiedComments = (post as any).comments.map((comment: any) => {
      const commentObj = comment.toObject();

      return {
        ...commentObj,
        isLikedByUser: commentObj.likes.some(
          (like: any) =>
            like.user.toString() === (req as any).user.userId.toString()
        ),
        isAuthor:
          commentObj.author._id.toString() ===
          (req as any).user.userId.toString(),
      };
    });

    res.status(200).json(modifiedComments);
  } catch (error) {
    console.error("Error getting post by id: ", error);
    res.status(500).json({ message: "Error getting post by id" });
  }
};

