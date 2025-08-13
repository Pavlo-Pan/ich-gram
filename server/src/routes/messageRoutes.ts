import { Router } from "express";
import authMiddleware from "../middlewares/authMiddleware";
import {
  getChatInfo,
  getMessages,
  getUserChats,
  sendMessage,
} from "../controllers/messageController";

const router: Router = Router();

router.post("/get_chat", authMiddleware, getChatInfo);
router.post("/send_message", authMiddleware, sendMessage);
router.get("/get_messages/:username", authMiddleware, getMessages);
router.get("/get_user_chats", authMiddleware, getUserChats);

export default router;
