"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { motion } from "framer-motion";

export default function Dashboard() {
  const router = useRouter();
  const [joinRoomId, setJoinRoomId] = useState("");

  // Create a new room
  const handleCreateRoom = () => {
    const newRoomId = uuidv4(); // generate unique Room ID
    router.push(`/room/${newRoomId}`);
  };

  // Join an existing room
  const handleJoinRoom = () => {
    if (!joinRoomId) return alert("Please enter Room ID");
    router.push(`/room/${joinRoomId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col items-center justify-center gap-8 bg-black text-white px-6 relative overflow-hidden"
    >
      {/* Background neon effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-green-700 to-green-900 opacity-30 blur-3xl animate-pulse -z-10"></div>

      {/* Heading */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-200"
      >
        Welcome to Draw & Guess Game
      </motion.h1>

      {/* Create Room Button */}
      <motion.button
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        onClick={handleCreateRoom}
        className="px-8 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg shadow-lg hover:shadow-[0_0_20px_#00ff99] transition transform hover:scale-105"
      >
        Create Room
      </motion.button>

      {/* Join Room */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex flex-col md:flex-row gap-4 items-center"
      >
        <input
          type="text"
          placeholder="Enter Room ID"
          value={joinRoomId}
          onChange={(e) => setJoinRoomId(e.target.value)}
          className="px-4 py-2 rounded border border-green-500 bg-black text-white focus:outline-none focus:ring-2 focus:ring-green-400"
        />
        <button
          onClick={handleJoinRoom}
          className="px-6 py-2 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg shadow-lg hover:shadow-[0_0_20px_#00ff99] transition transform hover:scale-105"
        >
          Join Room
        </button>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-6 text-gray-500 text-sm"
      >
        &copy; 2025 Neon Draw Game. Built with Next.js & TailwindCSS.
      </motion.footer>
    </motion.div>
  );
}
