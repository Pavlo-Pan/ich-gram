import { Request, Response } from "express";
import Comment from "../../models/commentModel";

export const deleteComment = async (req: Request, res: Response) => {
  try {
    const { commentId } = req.params;
    if (!commentId) {
      res.status(404).json({ message: "Id is required" });
      return;
    }

    await Comment.findByIdAndDelete(commentId);
    res.status(204).json({ message: "Post deleted successfully" });
    console.log("Deleted successfully");
  } catch (error) {
    console.error("Error deleting a post: ", error);
    res.status(500).json({ message: "Error deleting post" });
  }
};
