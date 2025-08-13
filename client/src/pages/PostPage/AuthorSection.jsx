import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import s from "../Pages.module.scss";

export const AuthorSection = ({ post, authorImg }) => (
  <div className={s.authorContainer}>
    <div className={s.authorInfo}>
      <Link to={`/profile/${post?.author?.username}`}>
        <Avatar src={authorImg} size="27" round={true} />
      </Link>
      <p>{post?.author?.username} </p>
    </div>
  </div>
);

AuthorSection.propTypes = {
  post: PropTypes.object,
  authorImg: PropTypes.any,
};
