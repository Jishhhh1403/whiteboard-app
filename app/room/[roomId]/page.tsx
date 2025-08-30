"use client";

import { useEffect, useRef, useState } from "react";
import io, { Socket } from "socket.io-client";
import Whiteboard from "../../../components/whiteboard";

const socket: Socket = io("http://localhost:3001");

export default function RoomPage() {
  const [players, setPlayers] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");
  const [role, setRole] = useState<"artist" | "guesser" | null>(null);
  const [artistId, setArtistId] = useState<string | null>(null);
  const [word, setWord] = useState<string | null>(null);
  const [timer, setTimer] = useState<number>(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const name = prompt("Enter your name") || "Player";
    socket.emit("join", { name });

    socket.on("playersUpdate", (data) => setPlayers(data));

    socket.on("roundStarted", ({ artistId, duration }) => {
      setArtistId(artistId);
      setTimer(duration);
      setWord(null);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      if (socket.id === artistId) setRole("artist");
      else setRole("guesser");
    });

    socket.on("wordAssigned", ({ word }) => {
      setWord(word);
    });

    socket.on("receiveMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on("correctGuess", ({ name }) => {
      setMessages((prev) => [...prev, { system: true, message: `${name} guessed correctly!` }]);
    });

    socket.on("roundEnded", ({ correctWord }) => {
      setMessages((prev) => [...prev, { system: true, message: `Round ended. Word was: ${correctWord}` }]);
      if (timerRef.current) clearInterval(timerRef.current);
      setTimer(0);
    });

    return () => {
      socket.disconnect();
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const sendMessage = () => {
    if (input.trim()) {
      socket.emit("sendMessage", { message: input });
      setInput("");
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 flex">
        <Whiteboard socket={socket} isArtist={role === "artist"} />
        <div className="w-1/3 border-l p-2 flex flex-col">
          <h2 className="font-bold">Players</h2>
          <ul>
            {players.map((p) => (
              <li key={p.id} className={p.id === artistId ? "font-bold" : ""}>
                {p.name} ({p.score})
              </li>
            ))}
          </ul>

          <h2 className="font-bold mt-4">Chat</h2>
          <div className="flex-1 overflow-y-auto border p-1">
            {messages.map((m, i) => (
              <div key={i} className={m.system ? "text-gray-500" : ""}>
                {m.system ? m.message : `${m.playerId}: ${m.message}`}
              </div>
            ))}
          </div>
          <div className="flex mt-2">
            <input
              className="border flex-1"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button className="ml-2 bg-blue-500 text-white px-2" onClick={sendMessage}>
              Send
            </button>
          </div>
          <div className="mt-2">Time left: {timer}s</div>
          {role === "artist" && word && <div className="mt-2">Your word: {word}</div>}
        </div>
      </div>
    </div>
  );
}