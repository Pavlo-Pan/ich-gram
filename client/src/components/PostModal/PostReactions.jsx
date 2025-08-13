import PropTypes from "prop-types";
import Like from "../../components/icons/Like";
import ActiveLike from "../../components/icons/ActiveLike";
import CommentIcon from "../../components/icons/Comment";
import { formatDate } from "../../utils/dateUtils";
import s from "./PostModal.module.scss";

export const PostReactions = ({ post, handleLikeClick, setFocus }) => (
  <div className={s.reactionsContainer}>
    <div className={s.reactions}>
      {post?.isLikedByUser ? (
        <ActiveLike onClick={handleLikeClick} alt={post?._id} />
      ) : (
        <Like onClick={handleLikeClick} alt={post?._id} />
      )}
      <CommentIcon onClick={() => setFocus("content")} alt="comment" />
    </div>
    <p className={s.postLikes}>{[post?.like_count] + " "}likes</p>
    <p className={s.date}>{formatDate(post?.createdAt)}</p>
  </div>
);

PostReactions.propTypes = {
  post: PropTypes.object,
  handleLikeClick: PropTypes.func,
  setFocus: PropTypes.func,
};
