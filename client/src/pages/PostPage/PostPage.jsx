import s from "../Pages.module.scss";
import { Layout } from "../../layouts";
import { Toaster } from "react-hot-toast";
import { useGetPost } from "../../customHooks/useGetPost";
import { useCommentForm } from "../../customHooks/useCommentForm";
import { PostContent } from "../../components/PostModal/PostContent";
import { PostReactions } from "../../components/PostModal/PostReactions";
import { CommentForm } from "../../components/PostModal/CommentForm";
import { AuthorSection } from "./AuthorSection";

export const PostPage = () => {
  const {
    post,
    isLoading,
    isLoadingC,
    isFetching,
    isFetchingC,
    error,
    errorC,
    comments,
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
    <Layout>
      <main className={s.postPage}>
        <div className={s.postPageContent}>
          <div className={s.imageContainer}>
            <img className={s.postImg} src={post?.image} alt="post" />
          </div>
          <div className={s.interactiveSide}>
            <AuthorSection post={post} authorImg={authorImg} />
            <PostContent post={post} comments={comments} authorImg={authorImg} />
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
      </main>
    </Layout>
  );
};
