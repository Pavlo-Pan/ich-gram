import { useEffect, useRef, useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { useGetMessagesQuery, useGetChatInfoQuery } from "../services/chatApi";
import { useChatSocket } from "./useChatSocket";

export const useMessages = () => {
  const socketRef = useChatSocket();

  const { user } = useOutletContext();
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const { username } = useParams();

  const messagesEndRef = useRef(null);
  const {
    data: chat,
    isLoading,
    isFetching,
    error,
  } = useGetChatInfoQuery(username);

  const {
    data: messagesData = [],
    isLoading: isLoadingM,
    isFetching: isFetchingM,
    isSuccess: isMessagesFetched,
    refetch,
  } = useGetMessagesQuery(username);

  let chatId;

  if (chat) {
    chatId = chat._id;
  }
  useEffect(() => {
    if (messagesData && isMessagesFetched) {
      const refetchMessages = async () => {
        try {
          setMessages([]);
          await refetch(username).unwrap();
          if (messagesData)
            setMessages((prevMes) => [...prevMes, ...messagesData]);
        } catch (error) {
          console.error("Error refetching messages: ", error);
        }
      };

      if (messages.length > 0) {
        refetchMessages();
      } else {
        setMessages((prevMes) => [...prevMes, ...messagesData]);
      }
    }
  }, [username, messagesData]);

  useEffect(() => {
    if (chatId) {
      socketRef.current?.emit("joinRoom", chatId);
    }

    socketRef.current?.on("receiveMessage", (message) => {
      if (message) {
        setMessages((prevMessages) => [...prevMessages, message]);
      }
    });

    return () => {
      if (chatId) {
        socketRef.current?.emit("leaveRoom", chatId);
      }
      socketRef.current?.off("receiveMessage");
    };
  }, [chatId]);

  const onInputKeyDown = async (e) => {
    if (e.key === "Enter" && newMessage) {
      if (!chat?.receiver) return;

      socketRef.current?.emit("sendMessage", {
        authorId: user._id,
        receiverId: chat?.receiver._id,
        content: newMessage,
      });
      setNewMessage("");
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return {
    chat,
    isLoading,
    isFetching,
    error,
    user,
    username,
    isFetchingM,
    isLoadingM,
    messages,
    chatId,
    onInputKeyDown,
    newMessage,
    setNewMessage,
    messagesEndRef,
  };
};

