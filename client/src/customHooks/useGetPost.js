import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import {
  useFollowUserMutation,
  useUnfollowUserMutation,
} from "../services/userApi";
import {
  useGetPostQuery,
  useLikePostMutation,
  useUnlikePostMutation,
  useGetCommentsQuery,
  commentsAdapter,
} from "../services/postApi";
import { navContext } from "../context/navContext";
import toast from "react-hot-toast";

export const useGetPost = () => {
  const { postId } = useParams();

  const {
    data: post,
    isLoading,
    isFetching,
    isSuccess,
    error,
  } = useGetPostQuery(postId);

  const {
    data: commentsData,
    isLoading: isLoadingC,
    isFetching: isFetchingC,
    error: errorC,
  } = useGetCommentsQuery(postId);

  const comments = commentsData
    ? commentsAdapter.getSelectors().selectAll(commentsData)
    : [];

  const { navState } = useContext(navContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const closeModal = () => {
    navigate(-1);
  };

  const [likePost] = useLikePostMutation();
  const [unLikePost] = useUnlikePostMutation();
  const [followUser] = useFollowUserMutation();
  const [unfollowUser] = useUnfollowUserMutation();

  const [isFollowed, setIsFollowed] = useState(
    post?.isAuthorFollowedByUser || null
  );

  useEffect(() => {
    if (isSuccess) {
      setIsFollowed(post?.isAuthorFollowedByUser);
    }
  }, [isSuccess, post]);

  const handleFollowClick = async () => {
    setIsFollowed((prev) => !prev);
    try {
      isFollowed
        ? await unfollowUser(post.author.username).unwrap()
        : await followUser(post.author.username).unwrap();
    } catch (error) {
      console.error("Follow error:", error);
      toast.error("Follow error");
    }
  };

  const handleLikeClick = async () => {
    try {
      post?.isLikedByUser
        ? await unLikePost(post._id).unwrap()
        : await likePost(post._id).unwrap();
    } catch (error) {
      console.error("Like error:", error);
      toast.error("Like error");
    }
  };

  useEffect(() => {
    if (navState === "c") {
      closeModal();
    }
  }, [navState, closeModal]);

  return {
    post,
    isLoading,
    isLoadingC,
    isFetching,
    isFetchingC,
    error,
    errorC,
    isSuccess,
    comments,
    navState,
    location,
    isMoreOpen,
    setIsMoreOpen,
    closeModal,
    isFollowed,
    handleFollowClick,
    handleLikeClick,
  };
};
