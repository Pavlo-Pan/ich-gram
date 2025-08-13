import { Request, Response } from "express";
import Chat from "../../models/chatModel";

export const getUserChats = async (req: Request, res: Response) => {
  try {
    if (!req.user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const chats = await Chat.find({
      $or: [{ user1: req.user.userId }, { user2: req.user.userId }],
    })
      .populate({
        path: "user1",
        select: "profile_image username",
      })
      .populate({
        path: "user2",
        select: "profile_image username",
      })
      .populate({
        path: "last_message",
        populate: {
          path: "author",
          select: "username profile_image",
        },
      });

    res.status(200).json(chats);
  } catch (error) {
    console.error("Error getting user chats: ", error);

    res.status(500).json({ message: "Error getting user chats" });
  }
};
