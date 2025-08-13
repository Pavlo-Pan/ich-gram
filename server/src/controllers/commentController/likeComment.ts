import { Request, Response } from "express";
import User from "../../models/userModel";
import Like from "../../models/likeModel";
import Notification from "../../models/notificationModel";
import Comment from "../../models/commentModel";

export const likeComment = async (req: Request, res: Response) => {
  try {
    const { commentId } = req.params;
    if (!commentId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }
    const comment = await Comment.findById(commentId);
    if (!comment) {
      res.status(404).json({ message: "Comment now found" });
      return;
    }

    const receiver = await User.findById(comment.author);
    if (!receiver) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const newLike = await Like.create({
      user: (req as any).user.userId,
      comment: commentId,
    });

    const newNotification = await Notification.create({
      user: comment.author,
      sender: (req as any).user.userId,
      comment: comment._id,
      type: "liked your comment",
    });

    await newLike.save();
    comment.likes.push(newLike._id);
    comment.like_count += 1;
    await comment.save();
    receiver.notifications.push(newNotification._id);
    await receiver.save();
    res.status(201).json({ message: "Like for comment created successfully" });
  } catch (error) {
    console.error("Error adding like to a comment: ", error);
    res.status(500).json({ message: "Error adding like to a comment" });
  }
};
