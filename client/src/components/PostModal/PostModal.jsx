import s from "./PostModal.module.scss";
import { PostActionsModal } from "../PostModal";
import { Toaster } from "react-hot-toast";
import { useGetPost } from "../../customHooks/useGetPost";
import { useCommentForm } from "../../customHooks/useCommentForm";
import { CommentForm } from "./CommentForm";
import { PostHeader } from "./PostHeader";
import { PostContent } from "./PostContent";
import { PostReactions } from "./PostReactions";

export const PostModal = () => {
  const {
    post,
    isLoading,
    isLoadingC,
    isFetching,
    isFetchingC,
    error,
    errorC,
    comments,
    location,
    isMoreOpen,
    setIsMoreOpen,
    closeModal,
    isFollowed,
    handleFollowClick,
    handleLikeClick,
  } = useGetPost();

  const {
    register,
    handleSubmit,
    setFocus,
    showEmojiPicker,
    setShowEmojiPicker,
    onEmojiClick,
    onComment,
  } = useCommentForm(post?._id);

  if (isLoading || isFetching || isLoadingC || isFetchingC)
    return <div className="loaderS"></div>;
  if (error || errorC) return <div>Something went wrong...</div>;
  if (!post) return <div>Something went wrong...</div>;

  const avatarVersion = localStorage.getItem("avatarVersion");
  const authorImg = post?.isAuthor
    ? `${post?.author?.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
    : post?.author?.profile_image;

  return (
    location.state.backgroundLocation &&
    post && (
      <div
        onClick={() => {
          closeModal();
        }}
        className={s.postModal}
      >
        {isMoreOpen && (
          <PostActionsModal setIsMoreOpen={setIsMoreOpen} post={post} />
        )}

        <div
          onClick={(e) => {
            e.stopPropagation();
          }}
          className={s.postModalContent}
        >
          <div className={s.imageContainer}>
            <img className={s.postImg} src={post?.image} alt="post" />
          </div>
          <div className={s.interactiveSide}>
            <PostHeader
              post={post}
              authorImg={authorImg}
              isFollowed={isFollowed}
              handleFollowClick={handleFollowClick}
              setIsMoreOpen={setIsMoreOpen}
            />
            <PostContent
              post={post}
              comments={comments}
              authorImg={authorImg}
            />
            <PostReactions
              post={post}
              handleLikeClick={handleLikeClick}
              setFocus={setFocus}
            />
            <CommentForm
              register={register}
              handleSubmit={handleSubmit}
              showEmojiPicker={showEmojiPicker}
              setShowEmojiPicker={setShowEmojiPicker}
              onEmojiClick={onEmojiClick}
              onComment={onComment}
            />
          </div>
        </div>
        <Toaster position="top-center" reverseOrder={false} />
      </div>
    )
  );
};
