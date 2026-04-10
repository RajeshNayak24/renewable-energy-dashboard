"use client";

import { useState } from "react";
import { store } from "@/lib/store";

export default function AIChat() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<{ role: string; content: string }[]>(
    [],
  );
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!question) return;

    const userMessage = { role: "user", content: question };
    setMessages((prev) => [...prev, userMessage]);

    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          inputs: store.inputs,
          results: store.results,
        }),
      });

      const data = await res.json();

      const aiMessage = {
        role: "assistant",
        content: data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setQuestion("");
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div className="relative rounded-2xl p-px bg-linear-to-r from-purple-600 via-indigo-500 to-blue-500 mt-10">
      <div className="rounded-2xl bg-zinc-900 hover:bg-zinc-800 transition duration-200/90 backdrop-blur p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white">
            🤖
          </div>
          <h2 className="text-lg font-semibold text-white">AI Assistant</h2>
        </div>

        <div className="h-72 overflow-y-auto space-y-3 p-3 rounded-xl bg-zinc-950 border border-zinc-800">
          {messages.length === 0 && (
            <div className="text-zinc-400 text-sm border border-zinc-700 rounded-xl p-3 w-fit">
              Hi there! I&apos;m your AI assistant. Ask me about your
              investment...
            </div>
          )}

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`px-3 py-2 rounded-xl max-w-[75%] text-sm ${
                  msg.role === "user"
                    ? "bg-linear-to-r from-purple-500 to-blue-500 text-white"
                    : "bg-zinc-800 text-zinc-200 border border-zinc-700"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {loading && <p className="text-sm text-zinc-400">Thinking...</p>}
        </div>

        <div className="flex items-center gap-2 bg-zinc-950 border border-zinc-800 rounded-full px-3 py-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about your project..."
            className="flex-1 bg-transparent text-white outline-none placeholder:text-zinc-500"
          />

          <button
            onClick={handleAsk}
            className="px-4 py-1 rounded-full bg-linear-to-r from-purple-500 to-blue-500 text-white text-sm hover:opacity-90"
          >
            Ask
          </button>
        </div>
      </div>
    </div>
  );
}
