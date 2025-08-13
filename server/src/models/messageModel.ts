import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  author: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  receiver: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  chat: { type: mongoose.Types.ObjectId, ref: "Chat", required: true },
  content: { type: String, required: true, maxLength: 255 },
  createdAt: { type: Date, default: Date.now },
});

const Message = mongoose.model("Message", messageSchema);
export default Message;
