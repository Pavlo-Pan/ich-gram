import s from "./Pages.module.scss";
import { Layout } from "../layouts";
import { Outlet, useParams, Link } from "react-router-dom";
import { useGetUserChatsQuery } from "../services/chatApi";
import { useGetMeQuery } from "../services/userApi";
import MessagesIcon from "../components/icons/MessagesIcon";
import Avatar from "react-avatar";
import { useEffect } from "react";
import { formatDate } from "../utils/dateUtils";
import CommentSkeleton from "../components/Skeletons/CommentSkeleton";

export const ChatPage = () => {
  const { data: user } = useGetMeQuery();
  const {
    data: chats,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetUserChatsQuery();

  const { username } = useParams();

  useEffect(() => {
    refetch();
  }, [username, refetch]);

  console.log(chats);


  if (error) return <p>Something went wrong...</p>;

  return (
    <Layout>
      <main className={s.chatPage}>
        <div className={s.chatList}>
          <h2>{user?.username}</h2>
          <div className={s.chats}>
            {(isLoading || isFetching) && <CommentSkeleton />}

            {chats?.length > 0 &&
              chats?.map((chat) => {
                if (!chat?.user1 || !chat?.user2) return null;
                const chatUsername =
                  chat.user1.username === user?.username
                    ? chat.user2.username
                    : chat.user1.username;

                const isActive = username === chatUsername;

                return (
                  <Link
                    to={`/messages/${chatUsername}`}
                    key={chat._id}
                    className={s.chatLink}
                    style={{
                      backgroundColor: isActive ? "#efefef" : "#ffffff",
                    }}
                  >
                    <Avatar
                      src={
                        chat.user1.username === user?.username
                          ? chat.user2?.profile_image
                          : chat.user1?.profile_image
                      }
                      size="56"
                      round={true}
                    />

                    <div className={s.chatText}>
                      <p className={s.chatUsername}>{chatUsername}</p>
                      {chat?.last_message ? (
                        <p className={s.chatInfo}>
                          {chat?.last_message?.author?.username ===
                          user?.username
                            ? "You"
                            : chat?.last_message?.author?.username}{" "}
                          sent a message. ·{" "}
                          {formatDate(chat?.last_message?.createdAt)}

                        </p>
                      ) : (
                        <p className={s.chatInfo}>No messages yet</p>
                      )}
                    </div>
                  </Link>
                );
              })}
          </div>
        </div>
        <div className={s.chatMain}>
          {!username && (
            <div className={s.msgWelcome}>
              <MessagesIcon alt="messages" />
              <h3> Your messages </h3>
            </div>
          )}
          <Outlet context={{ user }} />
        </div>
      </main>
    </Layout>
  );
};
