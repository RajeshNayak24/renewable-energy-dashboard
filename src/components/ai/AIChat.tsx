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
    <div className="p-4 border rounded-lg space-y-4">
      <h2 className="text-lg font-semibold">AI Research Assistant</h2>

      <div className="h-64 overflow-y-auto border p-2 rounded space-y-2">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-2 rounded ${
              msg.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-gray-100 text-left"
            }`}
          >
            {msg.content}
          </div>
        ))}

        {loading && <p>Thinking...</p>}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask about your project..."
          className="flex-1 border p-2 rounded"
        />
        <button
          onClick={handleAsk}
          className="px-4 py-2 bg-black text-white rounded"
        >
          Ask
        </button>
      </div>
    </div>
  );
}
