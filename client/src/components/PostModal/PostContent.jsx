import React, { Suspense } from "react";
import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import PropTypes from "prop-types";
import CommentSkeleton from "../Skeletons/CommentSkeleton";
import { formatDate } from "../../utils/dateUtils";
import s from "./PostModal.module.scss";
import ColoredBorder from "../../components/icons/ColoredBorder";

const Comment = React.lazy(() => import("./Comment"));

export const PostContent = ({ post, comments, authorImg }) => (
  <div className={s.contentAndComments}>
    <div className={s.content}>
      <div className={s.photoSide}>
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
      </div>
      <div className={s.contentSide}>
        <p className={s.contentBody}>
          <span>{post?.author?.username}</span> {post?.content}
        </p>{" "}
        <p className={s.date}>{formatDate(post?.createdAt)}</p>
      </div>
    </div>
    <div className={s.comments}>
      {comments?.map((comment) => (
        <Suspense key={comment._id} fallback={<CommentSkeleton />}>
          <Comment comment={comment} />
        </Suspense>
      ))}
    </div>
  </div>
);

PostContent.propTypes = {
  post: PropTypes.object,
  comments: PropTypes.array,
  authorImg: PropTypes.any,
};
