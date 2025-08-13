import s from "./Messages.module.scss";
import Avatar from "react-avatar";
import { formatMessagesDate, tenMin } from "../../utils/dateUtils";
import PropTypes from "prop-types";

export const DisplayMessages = ({ messages, user, userProfileImg, messagesEndRef }) => {
  console.log("MESSAGES:", messages);
  return (
    <div className={s.messages}>
      {messages?.map((message, index, arr) => {
        const prevMessage = arr[index - 1];
        const showTime =
          !prevMessage ||
          new Date(message.createdAt).getTime() -
            new Date(prevMessage.createdAt).getTime() >
            tenMin;

        return (
          <div key={message._id}>
            {showTime && (
              <div className={s.showTime}>{formatMessagesDate(message.createdAt)}</div>
            )}

            <div
              className={
                message?.author?.username === user?.username
                  ? s.messageContainerRight
                  : s.messageContainerLeft
              }
            >
              {message.author.username === user?.username ? (
                <>
                  <p className={s.contentRight}>{message.content}</p>
                  <Avatar key={userProfileImg} src={userProfileImg} size="28" round />
                </>
              ) : (
                <>
                  <Avatar
                    key={message.author.profile_image}
                    src={message.author.profile_image}
                    size="28"
                    round
                  />
                  <p className={s.contentLeft}>{message.content}</p>
                </>
              )}
            </div>
          </div>
        );
      })}
      <div ref={messagesEndRef}></div>
    </div>
  );
};

DisplayMessages.propTypes = {
  messages: PropTypes.arrayOf(
    PropTypes.shape({
      _id: PropTypes.string.isRequired,
      content: PropTypes.string.isRequired,
      createdAt: PropTypes.string.isRequired,
      author: PropTypes.shape({
        username: PropTypes.string.isRequired,
        profile_image: PropTypes.string,
      }).isRequired,
    })
  ).isRequired,
  user: PropTypes.shape({
    username: PropTypes.string.isRequired,
  }).isRequired,
  userProfileImg: PropTypes.string.isRequired,
  messagesEndRef: PropTypes.shape({ current: PropTypes.instanceOf(Element) }),
};