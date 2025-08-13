import { Request, Response } from "express";
import Post from "../../models/postModel";
import Like from "../../models/likeModel";

export const unLikePost = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post || !req.user) {
      res.status(404).json({ message: "Post or user not found" });
      return;
    }

    const like = await Like.findOne({ user: req.user.userId, post: post._id });
    if (!like) {
      res.status(404).json({ message: "Like not found" });
      return;
    }

    await Like.deleteOne({ _id: like._id });

    post.likes = post.likes.filter(
      (likeId) => likeId.toString() !== like._id.toString()
    );
    post.like_count -= 1;
    await post.save();
    res.status(200).json({ message: "Like deleted successfully" });
  } catch (error) {
    console.error("Error unliking a post: ", error);
    res.status(500).json({ message: "Error unliking a post", error });
  }
};

