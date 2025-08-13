import { Request, Response } from "express";
import Post from "../../models/postModel";
import User from "../../models/userModel";
import Notification from "../../models/notificationModel";
import Comment from "../../models/commentModel";

export const addComment = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }
    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ message: "Post now found" });
      return;
    }
    const { content } = req.body;

    if (!content) {
      res.status(400).json({ message: "Content is required" });
      return;
    }
    if (!req.user) {
      res.status(401).json({ message: "User is not authorized" });
      return;
    }
    const receiver = await User.findById(post.author);
    if (!receiver) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const newComment = await Comment.create({
      post: postId,
      author: req.user.userId,
      content: content,
    });
    post.comments.push(newComment._id);
    await newComment.save();

    const newNotification = await Notification.create({
      user: post.author,
      sender: req.user.userId,
      post: postId,
      type: "commented on your post",
    });
    receiver.notifications.push(newNotification._id);
    await post.save();
    await receiver.save();
    const populatedComment = await newComment.populate({
      path: "author",
      select: "profile_image username",
    });

    const modifiedComment = {
      ...populatedComment.toObject(),
      isLikedByUser: false,
      isAuthor: true,
    };

    res.status(201).json(modifiedComment);
  } catch (error) {
    console.error("Error uploading comment: ", error);
    res.status(500).json({ message: "Error uploading comment" });
  }
};
