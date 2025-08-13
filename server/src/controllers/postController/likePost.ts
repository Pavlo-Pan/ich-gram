import { Request, Response } from "express";
import User from "../../models/userModel";
import Post from "../../models/postModel";
import Like from "../../models/likeModel";
import Notification from "../../models/notificationModel";

export const likePost = async (req: Request, res: Response) => {
  try {
    const { postId } = req.params;
    if (!postId) {
      res.status(400).json({ message: "Id is required" });
      return;
    }
    const post = await Post.findById(postId);
    if (!post) {
      res.status(404).json({ message: "Post not found" });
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
    const newLike = await Like.create({
      user: req.user.userId,
      post: postId,
    });
    await newLike.save();
    const newNotification = await Notification.create({
      user: post.author,
      sender: req.user.userId,
      post: postId,
      type: "liked your post",
    });
    post.likes.push(newLike._id);
    post.like_count += 1;
    await post.save();
    receiver.notifications.push(newNotification._id);
    await receiver.save();
    res.status(201).json({ message: "Like for post created successfully" });
  } catch (error) {
    console.error("Error adding like to a post: ", error);
    res.status(500).json({ message: "Error adding like to a post", error });
  }
};

