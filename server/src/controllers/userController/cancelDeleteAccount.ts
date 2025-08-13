import { Request, Response } from "express";
import User from "../../models/userModel";

export const cancelDeleteAccount = async (req: Request, res: Response) => {
  try {
    const user = await User.findById((req.user as any).userId);

    if (!user || !user.deleteAt) {
      res.status(400).json({ message: "No deletion scheduled" });
      return;
    }

    if (user.deleteAt <= new Date()) {
      res.status(400).json({ message: "Deletion already processed" });
      return;
    }

    user.deleteAt = undefined;
    await user.save();

    res.status(200).json({ message: "Account deletion cancelled" });
  } catch (error) {
    console.error("Error cancelling account deletion: ", error);
    res
      .status(500)
      .json({ message: "Error cancelling account deletion" });
  }
};

