import s from "./PostModal.module.scss";
import { Link } from "react-router-dom";
import Like from "../../components/icons/Like";
import ActiveLike from "../../components/icons/ActiveLike";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import { formatDate } from "../../utils/dateUtils";
import { Toaster } from "react-hot-toast";
import { useComment } from "../../customHooks/useComment";

export const Comment = ({ comment }) => {
  const { handleLikeClick, handleDeleteClick } = useComment(comment);

  const avatarVersion = localStorage.getItem("avatarVersion");
  const authorImg = comment?.isAuthor
    ? `${comment?.author?.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
    : comment?.author?.profile_image;

  return (
    <div className={s.comment}>
      <Toaster position="top-center" reverseOrder={false} />
      <div className={s.commentLeft}>
        <Link to={`/profile/${comment?.author?.username}`}>
          <Avatar src={authorImg} size="27" round={true} />
        </Link>

        <div className={s.commentBody}>
          <p className={s.commentText}>
            <span style={{ fontWeight: 500 }}>
              {comment?.author?.username + " "}
            </span>
            {comment?.content}
          </p>
          <div className={s.commentInfo}>
            <p className={s.date}>{formatDate(comment?.createdAt)}</p>
            <p> {comment?.like_count} likes</p>
            {comment?.isAuthor && (
              <p className={s.deleteComment} onClick={handleDeleteClick}>
                delete
              </p>
            )}
          </div>
        </div>
      </div>
      {comment?.isLikedByUser ? (
        <ActiveLike
          className={s.commentLike}
          onClick={handleLikeClick}
          alt={comment._id}
        />
      ) : (
        <Like
          className={s.commentLike}
          onClick={handleLikeClick}
          alt={comment._id}
        />
      )}
    </div>
  );
};

Comment.propTypes = {
  comment: PropTypes.object.isRequired,
};

export default Comment;
