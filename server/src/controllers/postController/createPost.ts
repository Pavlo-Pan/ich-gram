import { Request, Response } from "express";
import User from "../../models/userModel";
import Post from "../../models/postModel";
import { cloudinary } from "../../config/cloudinary";

export const createPost = async (req: Request, res: Response) => {
  try {
    const { content } = req.body;

    if (!req.user) {
      res.status(401).json({ message: "User not authenticated" });
      return;
    }

    if (!content) {
      res.status(400).json({ message: "Content is required" });
      return;
    }

    const user = await User.findById(req.user.userId);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    let postImageUrl = null;

    if (req.file) {
      const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

      const uploadedImage = await cloudinary.uploader.upload(base64Image, {
        folder: "posts",
        resource_type: "image",
      });

      postImageUrl = uploadedImage.secure_url;
    }

    const post = new Post({
      author: user._id,
      content,
      image: postImageUrl,
    });

    await post.save();
    user.posts.push(post._id);
    await user.save();

    res.status(201).json({ message: "Post created successfully", post });
  } catch (error) {
    console.error("Error creating post:", error);
    res.status(500).json({ message: "Error creating post", error });
  }
};

