import { Request, Response } from "express";
import User from "../../models/userModel";
import Post from "../../models/postModel";
import Comment from "../../models/commentModel";

export const getPostById = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }
    const post = await Post.findById(postId)
      .populate({
        path: "author",
        select: "profile_image username",
      })
      .select("-likes -comments");

    if (!post) {
      res.status(404).json({ message: "Post not found" });
      return;
    }

    const isAuthor =
      (post.author as any).username === (req as any).user.username;

    const likes = await Post.findById(postId).select("likes").populate("likes");

    const comments = await Comment.find({ post: postId });

    const isLikedByUser = (likes as any)?.likes.some(
      (like: any) =>
        like.user.toString() === (req as any).user.userId.toString()
    );

    const postAuthorFollowers = await User.findOne({
      username: (post.author as any).username,
    }).select("followers");

    const isAuthorFollowedByUser = (postAuthorFollowers as any)?.followers.some(
      (f: any): boolean => f.toString() === (req as any).user.userId.toString()
    );

    const modifiedPost = {
      ...post.toObject(),
      isAuthor,
      isLikedByUser,
      isAuthorFollowedByUser,
      comment_count: comments.length,
    };

    res.status(200).json(modifiedPost);
  } catch (error) {
    console.error("Error getting post by id: ", error);
    res.status(500).json({ message: "Error getting post by id" });
  }
};

