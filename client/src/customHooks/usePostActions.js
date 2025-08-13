import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useDeletePostMutation } from "../services/postApi";
import toast from "react-hot-toast";

export const usePostActions = (post) => {
  const location = useLocation();
  const navigate = useNavigate();

  const [mode, setMode] = useState("select");
  const [copied, setCopied] = useState(false);

  const [deletePost] = useDeletePostMutation();

  const onDeletePost = async () => {
    try {
      deletePost(post._id).unwrap();
      toast.success("Post deleted successfully");
      navigate(-1);
    } catch (error) {
      console.error("Error deleting post: ", error);
      toast.error("Error deleting post");
    }
  };

  return {
    location,
    mode,
    setMode,
    copied,
    setCopied,
    onDeletePost,
    navigate,
  };
};
