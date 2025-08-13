import { Request, Response } from "express";
import User, { UserType } from "../../models/userModel";
import Chat from "../../models/chatModel";
import Message from "../../models/messageModel";

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { username, content } = req.body;
    if (!req.user || !username || !content) {
      res.status(400).json({ message: "Receiver and content must be provided" });
      return;
    }

    const receiver: UserType | null = await User.findOne({ username });
    if (!receiver) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    let chat = await Chat.findOne({
      $or: [
        { user1: req.user.userId, user2: receiver._id },
        { user1: receiver._id, user2: req.user.userId },
      ],
    });

    if (!chat) {
      chat = new Chat({
        user1: req.user.userId,
        user2: receiver._id,
      });
      await chat.save();
    }

    const newMessage = await Message.create({
      author: req.user.userId,
      receiver: receiver._id,
      content,
      chat: chat._id,
    });

    chat.messages.push(newMessage._id);
    chat.last_message = newMessage._id;
    await chat.save();

    await newMessage.populate({
      path: "author",
      select: "username profile_image",
    });
    await newMessage.populate({
      path: "receiver",
      select: "username profile_image",
    });

    res.status(201).json(newMessage);
  } catch (error) {
    console.error("Error sending message: ", error);
    res.status(500).json({ message: "Error sending message" });
  }
};
