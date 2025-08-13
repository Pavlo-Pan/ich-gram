import s from "./Messages.module.scss";
import { Link } from "react-router-dom";
import Avatar from "react-avatar";
import { useMessages } from "../../customHooks/useMessages";
import { DisplayMessages } from "./DisplayMessages";

export const Messages = () => {
  const {
    chat,
    isLoading,
    isFetching,
    error,
    user,
    username,
    isFetchingM,
    isLoadingM,
    messages,
    onInputKeyDown,
    newMessage,
    setNewMessage,
    messagesEndRef,
  } = useMessages();

  if (!user) return <p>Loading...</p>;

  if (isLoading || isLoadingM || isFetching || isFetchingM)
    return <p className="loaderS"></p>;

  if (error) return <p>Something went wrong... {error.status}</p>;

  if (!username) return <p>You have no messages here. Write a message</p>;

  const avatarVersion = localStorage.getItem("avatarVersion");
  const userProfileImg = user?.profile_image
    ? `${user.profile_image}${avatarVersion ? `?v=${avatarVersion}` : ""}`
    : undefined;

  return (
    <div className={s.messagesContainer}>
      <div className={s.chatHeader}>
        <Link
          className={s.headerContent}
          to={`/profile/${chat?.receiver?.username}`}
        >
          <Avatar
            key={chat?.receiver?.profile_image}
            src={chat?.receiver?.profile_image}
            size="44"
            round={true}
          />

          <p>{chat?.receiver?.username}</p>
        </Link>
      </div>

      <div className={s.chatBody}>
        <div className={s.receiverInfo}>
          <Link to={`/profile/${username}`}>
            <Avatar
              key={chat?.receiver?.profile_image}
              src={chat?.receiver?.profile_image}
              size="69"
              round={true}
            />
          </Link>
          <Link to={`/profile/${username}`}>
            <p className={s.receiverUsername}>{chat?.receiver?.username}</p>
          </Link>
          <Link to={`/profile/${username}`} className={s.viewProfileBtn}>
            View profile
          </Link>
        </div>

        <DisplayMessages
          messages={messages}
          user={user}
          userProfileImg={userProfileImg}
          messagesEndRef={messagesEndRef}
        />
      </div>
      <input
        className={s.messageInput}
        placeholder="Write message"
        value={newMessage}
        onChange={(e) => {
          setNewMessage(e.target.value);
        }}
        onKeyDown={(e) => onInputKeyDown(e)}
      />
    </div>
  );
};
