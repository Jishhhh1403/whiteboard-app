"use client";

import { useState, useEffect } from "react";
import { io, Socket } from "socket.io-client";
import Whiteboard from "../../components/whiteboard";

export default function Home() {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const newSocket = io("http://localhost:4000"); // replace with your backend
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  if (!socket) return <div>Connecting...</div>; // wait for socket

  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold mb-4">🖌 Collaborative Whiteboard</h1>
      <Whiteboard socket={socket} roomId="demo-room" isArtist={false} />
    </main>
  );
}
