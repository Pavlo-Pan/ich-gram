import { useParams } from "react-router-dom";
import {
  useLikeCommentMutation,
  useUnLikeCommentMutation,
  useDeleteCommentMutation,
} from "../services/postApi";
import toast from "react-hot-toast";

export const useComment = (comment) => {
  const { postId } = useParams();
  const [likeComment] = useLikeCommentMutation();
  const [unlikeComment] = useUnLikeCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  const handleDeleteClick = async () => {
    try {
      await deleteComment({ commentId: comment._id, postId }).unwrap();
    } catch (error) {
      console.error("Error deleting comment:", error);
      toast.error("Error deleting comment");
    }
  };

  const handleLikeClick = async () => {
    try {
      comment?.isLikedByUser
        ? await unlikeComment({ commentId: comment._id, postId }).unwrap()
        : await likeComment({ commentId: comment._id, postId }).unwrap();
    } catch (error) {
      console.error("Like error:", error);
      toast.error("Like error");
    }
  };

  return {
    handleLikeClick,
    handleDeleteClick,
  };
};
