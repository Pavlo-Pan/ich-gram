import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

export const useChatSocket = () => {
  const socketRef = useRef();

  useEffect(() => {
    socketRef.current = io("http://localhost:3000", {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      withCredentials: true,
      transports: ["websocket"],
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, []);

  return socketRef;
};

