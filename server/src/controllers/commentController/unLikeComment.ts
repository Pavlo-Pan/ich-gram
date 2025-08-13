import { Request, Response } from "express";
import Like from "../../models/likeModel";
import Comment from "../../models/commentModel";

export const unLikeComment = async (req: Request, res: Response) => {
  try {
    const { commentId } = req.params;
    const comment = await Comment.findById(commentId);
    if (!comment) {
      res.status(404).json({ message: "Post now found" });
      return;
    }

    const like = await Like.findOne({
      user: (req as any).user.userId,
      comment: comment._id,
    });
    if (!like) {
      res.status(404).json({ message: "Like not found" });
      return;
    }

    await Like.deleteOne({ _id: like._id });

    comment.likes = comment.likes.filter(
      (likeId) => likeId.toString() !== like._id.toString()
    );
    comment.like_count -= 1;
    await comment.save();
    res.status(200).json({ message: "Like deleted successfully" });
  } catch (error) {
    console.error("Error unliking a comment: ", error);
    res.status(500).json({ message: "Error unliking a comment" });
  }
};
