import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { navContext } from "../context/navContext";
import {
  useCreatePostMutation,
  useUpdatePostMutation,
} from "../services/postApi";
import toast from "react-hot-toast";

export const useCreateOrEditPost = (mode, post = null) => {
  const { setIsNavModalOpen } = useContext(navContext);
  const [showEmoji, setShowEmoji] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      newContent: post?.content || "",
    },
  });

  const [createPost] = useCreatePostMutation();
  const [updatePost] = useUpdatePostMutation();

  const currentContent =
    mode === "create" ? watch("content") || "" : watch("newContent") || "";

  const onEmojiClick = (emojiData) => {
    setValue("content", currentContent + emojiData.emoji, {
      shouldValidate: true,
    });
    setShowEmoji(false);
  };

  const [preview, setPreview] = useState(mode === "edit" ? post?.image : null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    let toastId;
    if (mode === "create") {
      try {
        toastId = toast.loading("Creating post...");

        if (data.image) {
          formData.append("image", data.image[0]);
        }

        formData.append("content", data.content);
        await createPost(formData).unwrap();

        reset();
        toast.success("Post created successfully", { id: toastId });
        setIsNavModalOpen(false);
      } catch (error) {
        console.error("Failed create post: ", error);
        toast.error("Failed to create post", { id: toastId });
      }
    } else {
      try {
        toastId = toast.loading("Updating post...");
        await updatePost({
          postId: post?._id,
          credentials: { content: data.newContent },
        }).unwrap();

        reset();
        toast.success("Successfully updated", { id: toastId });
        navigate(-1);
      } catch (error) {
        console.error("Failed update post: ", error);
        toast.error("Failed to update post", { id: toastId });
      }
    }
  };

  return {
    showEmoji,
    setShowEmoji,
    register,
    handleSubmit,
    errors,
    currentContent,
    onEmojiClick,
    preview,
    handleFileChange,
    onSubmit,
  };
};
