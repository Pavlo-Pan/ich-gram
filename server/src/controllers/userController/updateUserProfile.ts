import { Request, Response } from "express";
import User from "../../models/userModel";
import { cloudinary } from "../../config/cloudinary";

export const updateUserProfile = async (req: Request, res: Response) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username }).select("-password");
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const { bio, website, newUsername } = req.body;

    if (!bio || !website || !newUsername) {
      res
        .status(400)
        .json({ message: "Bio, website and newUsername are required" });
      return;
    }

    if (newUsername !== username) {
      const existingUser = await User.findOne({ username: newUsername });
      if (existingUser) {
        res.status(400).json({ message: "Username already exists" });
        return;
      }
    }

    if (
      newUsername.length > 0 &&
      newUsername !== user.username &&
      newUsername.length <= 120
    )
      user.username = newUsername;
    if (
      website.length > 0 &&
      website !== user.username &&
      website.length <= 120
    )
      user.bio_website = website;
    if (bio.length > 0 && bio.length <= 150 && bio !== user.bio) user.bio = bio;

    if (req.file) {
      const base64Image = `data:${
        req.file.mimetype
      };base64,${req.file.buffer.toString("base64")}`;

      const uploadedImage = await cloudinary.uploader.upload(base64Image, {
        folder: "profile_images",
        resource_type: "image",
      });

      const profileImageUrl = uploadedImage.secure_url;
      user.profile_image = profileImageUrl;
    }
    await user.save();
    const updatedUser = await User.findById(user._id).select("-password");
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error updating profile", error });
  }
};

