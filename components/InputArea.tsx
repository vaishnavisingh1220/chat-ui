"use client";

import { useState } from "react";

type Props = {
  onSend: (text: string) => void;
};

export default function InputArea({ onSend }: Props) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    onSend(input);
    setInput("");
  };

  return (
    <div className="p-4 bg-gray-50">

      <div className="max-w-3xl mx-auto">

        <div className="flex items-center gap-2 
          bg-white rounded-full px-4 py-2 shadow-sm">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Message AI Assistant..."
            className="flex-1 bg-transparent outline-none text-sm"
          />

          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className={`px-3 py-1 rounded-full text-sm ${
              input.trim()
                ? "bg-blue-500 text-white"
                : "text-gray-400"
            }`}
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}