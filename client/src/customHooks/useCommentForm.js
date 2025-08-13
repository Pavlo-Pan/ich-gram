import { useState } from "react";
import { useAddCommentMutation } from "../services/postApi";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

export const useCommentForm = (postId) => {
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    setFocus,
  } = useForm({ mode: "onChange" });
  const [addComment] = useAddCommentMutation();

  const onEmojiClick = (emojiData) => {
    const currentContent = watch("content") || "";
    const newContent = currentContent + emojiData.emoji;
    setValue("content", newContent);
    setShowEmojiPicker(false);
  };

  const onComment = async (data) => {
    try {
      if (postId) {
        await addComment({ postId, credentials: data }).unwrap();
        reset();
      }
    } catch (error) {
      console.error("Could not add comment", error);
      toast.error("Error edding comment");
    }
  };

  return {
    register,
    handleSubmit,
    setFocus,
    showEmojiPicker,
    setShowEmojiPicker,
    onEmojiClick,
    onComment,
  };
};
