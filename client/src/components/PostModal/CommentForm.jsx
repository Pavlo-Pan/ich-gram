import s from "./PostModal.module.scss";
import Emoji from "../../components/icons/Emoji";
import EmojiPicker from "emoji-picker-react";
import PropTypes from "prop-types";

export const CommentForm = ({
  register,
  handleSubmit,
  showEmojiPicker,
  setShowEmojiPicker,
  onEmojiClick,
  onComment,
}) => (
  <div className={s.writeComment}>
    <form className={s.form} onSubmit={handleSubmit(onComment)}>
      <Emoji
        className={s.emojiBtn}
        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
        style={{
          backgroundColor: showEmojiPicker ? "rgb(239, 219, 105)" : "white",
        }}
        alt="emoji picker"
      />
      {showEmojiPicker && (
        <div className={s.emojiPicker}>
          <EmojiPicker
            width={300}
            height={300}
            searchDisabled={true}
            onEmojiClick={onEmojiClick}
          />
        </div>
      )}

      <input
        {...register("content", { required: true, maxLength: 120 })}
        className={s.commentInput}
        placeholder="Add Comment"
        type="text"
      />
      <button className={s.sendCommentBtn} type="submit">
        Send
      </button>
    </form>
  </div>
);

CommentForm.propTypes = {
  register: PropTypes.func.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  showEmojiPicker: PropTypes.bool.isRequired,
  setShowEmojiPicker: PropTypes.func.isRequired,
  onEmojiClick: PropTypes.func.isRequired,
  onComment: PropTypes.func.isRequired,
};
