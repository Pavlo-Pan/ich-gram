import { useLocation } from "react-router-dom";
import { useState } from "react";
import {
  useGetPostQuery,
  useLikePostMutation,
  useUnlikePostMutation,
} from "../services/postApi";
import { useDispatch } from "react-redux";
import { userApi } from "../services/userApi";
import toast from "react-hot-toast";

export const useGetPostCard = (postId) => {
  const location = useLocation();

  const { data: post, isLoading, isFetching, error } =
    useGetPostQuery(postId);
  const [likePost] = useLikePostMutation();
  const [unLikePost] = useUnlikePostMutation();

  const dispatch = useDispatch();
  const [isFullText, setIsFullText] = useState(false);

  const handleLikeClick = async () => {
    try {
      post?.isLikedByUser
        ? await unLikePost(post._id).unwrap()
        : await likePost(post._id).unwrap();
    } catch (error) {
      console.error("Error liking/unliking post:", error);
      toast.error("Like error");
    }
  };

  const handlePrefetchUser = () => {
    dispatch(
      userApi.util.prefetch("getUser", post.author.username, { force: true })
    );
  };

  return {
    location,
    post,
    isLoading,
    isFetching,
    error,
    isFullText,
    setIsFullText,
    handleLikeClick,
    handlePrefetchUser,
  };
};
