import React from "react";
import { motion } from "framer-motion";

export default function AchievementModal({ open, onClose }) {
  if (!open) return null;

  return (
    <motion.div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[999]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-lg mx-auto mt-32 bg-light-card dark:bg-[#14141b] p-6 rounded-2xl border dark:border-gray-700 shadow-neon text-light-text dark:text-white"
      >
        <h2 className="text-2xl font-bold">🏆 Hackathon Victory — 2023</h2>

        <p className="mt-3">
          Won 1st Prize for building JobTown, a job searching platform helping uneducated individuals.
        </p>

        <img
          src="/images/hackathon_2023.png"
          className="w-full mt-5 rounded-xl shadow-md"
        />

        <button
          onClick={onClose}
          className="mt-6 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}
