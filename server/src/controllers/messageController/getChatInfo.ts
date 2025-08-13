import { Request, Response } from "express";
import User, { UserType } from "../../models/userModel";
import Chat from "../../models/chatModel";

export const getChatInfo = async (req: Request, res: Response) => {
  try {
    const { username } = req.body;
    if (!username || !req.user) {
      res.status(400).json({ message: "Receiver and sender must be provided" });
      return;
    }
    const receiver: UserType | null = await User.findOne({
      username: username,
    });
    if (!receiver) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    let chat = await Chat.findOne({
      $or: [
        { user1: req.user.userId, user2: receiver._id },
        { user1: receiver._id, user2: req.user.userId },
      ],
    })
      .select("-messages")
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

    if (!chat) {
      chat = new Chat({
        user1: req.user.userId,
        user2: receiver._id,
      });
      await chat.save();

      await chat.populate({
        path: "user1",
        select: "profile_image username",
      });
      await chat.populate({
        path: "user2",
        select: "profile_image username",
      });
      await chat.populate({
        path: "last_message",
        populate: {
          path: "author",
          select: "username profile_image",
        },
      });
    }

    const modifiedChat = {
      ...chat.toObject(),
      receiver:
        (chat as any).user1._id.toString() === req.user.userId.toString()
          ? chat.user2
          : chat.user1,
    };

    res.status(200).json(modifiedChat);
  } catch (error) {
    console.error("Error getting chat: ", error);

    res.status(500).json({ message: "Error getting chat" });
  }
};
