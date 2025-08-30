"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function SignupPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden"
    >
      {/* Background neon effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-green-900 via-green-700 to-green-900 opacity-40 blur-3xl animate-pulse -z-10"></div>

      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-200 animate-pulse"
      >
        Sign Up
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mb-8 text-center max-w-lg"
      >
        Sign up with Google to start drawing and guessing in real-time multiplayer rooms.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05, boxShadow: "0 0 20px #00ff99" }}
        whileTap={{ scale: 0.95 }}
        onClick={() => signIn("google")}
        className="px-8 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg shadow-lg transition duration-300"
      >
        Sign up with Google
      </motion.button>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-6"
      >
        Already have an account?{" "}
        
    <button
    onClick={() =>
        signIn("google", { callbackUrl: "/dashboard" })
    }
    className="px-8 py-3 bg-green-500 hover:bg-green-400 text-black font-semibold rounded-lg shadow-lg transition duration-300"
    >
    Sign up with Google
    </button>

      </motion.div>
    </motion.main>
  );
}
