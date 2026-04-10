"use client";

import { useState } from "react";
import AIChat from "./AIChat";

export default function AIChatModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-9999 w-14 h-14 rounded-full bg-linear-to-r from-purple-500 to-blue-500 text-white text-xl shadow-lg hover:scale-105 transition"
      >
        🤖
      </button>

      {open && (
        <div className="fixed inset-0 z-9999 bg-black/70 backdrop-blur-sm flex items-end md:items-center justify-center">

          <div className="w-full md:w-125 h-[80vh] md:h-150 bg-zinc-950 border border-zinc-800 rounded-t-2xl md:rounded-2xl p-4 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-zinc-400 hover:text-white"
            >
              ✕
            </button>
            <div className="h-full">
              <AIChat />
            </div>

          </div>
        </div>
      )}
    </>
  );
}