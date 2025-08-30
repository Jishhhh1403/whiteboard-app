"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
    >
      {/* Background neon green effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-green-700 to-green-900 opacity-40 blur-3xl animate-pulse -z-10"></div>

      {/* Heading */}
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-200 animate-pulse"
      >
        🎨 Neon Draw Game
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="text-lg md:text-xl max-w-3xl text-center mb-8"
      >
        Join the ultimate multiplayer drawing & guessing game! One player draws, others guess. Correct guesses earn points. Rotate roles every round. Can you become the top artist?
      </motion.p>

      {/* Rules Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="bg-gray-900 bg-opacity-50 p-6 rounded-lg shadow-lg max-w-3xl mb-8 border border-green-500"
      >
        <h2 className="text-2xl font-semibold mb-4 text-green-400">How to Play</h2>
        <ul className="list-disc list-inside space-y-2 text-gray-300">
          <li>Sign up or log in to join a game.</li>
          <li>Create a room or join using a room ID.</li>
          <li>Each round, one player becomes the <span className="text-green-400">artist</span>.</li>
          <li>The artist draws the given word in 30 seconds.</li>
          <li>Other players <span className="text-green-400">guess</span> the word via chat (one word only).</li>
          <li>Correct guesses earn points for both artist and guesser.</li>
          <li>Roles rotate until each player has drawn once. The highest score wins!</li>
        </ul>
      </motion.div>

      {/* Sign Up Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="flex gap-6"
      >
        <Link
          href="/signup"
          className="px-6 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg shadow-lg transition duration-300 hover:scale-105"
        >
          Sign Up
        </Link>
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-6 text-gray-500 text-sm"
      >
        &copy; 2025 Neon Draw Game. Built with Next.js & TailwindCSS.
      </motion.footer>
    </motion.main>
  );
}
