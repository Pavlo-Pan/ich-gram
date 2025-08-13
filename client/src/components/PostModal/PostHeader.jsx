import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import MoreActions from "../../components/icons/MoreActions";
import ColoredBorder from "../../components/icons/ColoredBorder";
import s from "./PostModal.module.scss";

export const PostHeader = ({
  post,
  authorImg,
  isFollowed,
  handleFollowClick,
  setIsMoreOpen,
}) => (
  <div className={s.authorContainer}>
    <div className={s.authorInfo}>
      <Link to={`/profile/${post?.author?.username}`}>
        <div className={s.avatarWrapper}>
          <Avatar
            src={authorImg}
            size="27"
            round={true}
            className={s.avatar}
          />
          <ColoredBorder className={s.coloredBorder} />
        </div>
      </Link>
      <p>{post?.author?.username} </p>
      {!post?.isAuthor && <p>•</p>}
      {!post?.isAuthor && (
        <p className={s.followAuthorBtn} onClick={handleFollowClick}>
          {isFollowed ? "Unfollow" : "Follow"}
        </p>
      )}
    </div>
    {post?.isAuthor && (
      <MoreActions
        onClick={() => {
          setIsMoreOpen(true);
        }}
        className={s.viewMore}
        alt="more"
      />
    )}
  </div>
);

PostHeader.propTypes = {
  post: PropTypes.object,
  authorImg: PropTypes.any,
  isFollowed: PropTypes.bool,
  handleFollowClick: PropTypes.func,
  setIsMoreOpen: PropTypes.func,
};
