import { Request, Response } from "express";
import Notification from "../../models/notificationModel";

export const followUser = async (req: Request, res: Response) => {
  try {
    const user = (req as any).targetUser;
    const me = (req as any).me;
    const followed = (req as any).followed;

    if (followed) {
      res.status(404).json({ message: "User is already followed" });
      return;
    }

    user.followers.push(me._id);
    me.followings.push(user._id);
    const newNotification = await Notification.create({
      user: user._id,
      sender: me._id,
      type: "started following you",
    });
    user.notifications.push(newNotification._id);
    await me.save();
    await user.save();

    res.status(201).json({
      _id: user._id,
      profile_image: user.profile_image,
      username: user.username,
    });
  } catch (error) {
    console.error("Error following a user: ", error);
    res.status(500).json({ message: "Error following a user" });
  }
};

