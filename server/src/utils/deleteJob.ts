import User from "../models/userModel";

export const scheduleDeletionJob = () => {
  const checkAndDelete = async () => {
    try {
      const now = new Date();
      const users = await User.find({ deleteAt: { $lte: now } });
      for (const u of users) {
        await User.findByIdAndDelete(u._id);
      }
    } catch (error) {
      console.error("Error deleting scheduled accounts: ", error);
    }
  };

  checkAndDelete();
  setInterval(checkAndDelete, 60 * 60 * 1000);
};

