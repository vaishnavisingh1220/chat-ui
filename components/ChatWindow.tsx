"use client";

import { useState, useRef, useEffect } from "react";
import Message from "./Message";
import InputArea from "./InputArea";

type Msg = {
  id: string;
  content: string;
  role: "user" | "assistant";
  timestamp: string;
};

export default function ChatWindow() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  const getTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Msg = {
      id: Date.now().toString(),
      content: text,
      role: "user",
      timestamp: getTime(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({ message: text }),
      });

      const data = await res.json();

      const botMsg: Msg = {
        id: Date.now().toString(),
        content: data.message,
        role: "assistant",
        timestamp: getTime(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          content: "Something went wrong ❌",
          role: "assistant",
          timestamp: getTime(),
        },
      ]);
    }

    setLoading(false);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 flex flex-col">

      {/* EMPTY STATE */}
      {messages.length === 0 && (
        <div className="flex-1 flex items-center justify-center">

          <div className="flex flex-col items-center gap-3">

            <div className="w-12 h-12 rounded-full 
              bg-gradient-to-r from-blue-500 to-purple-500 
              text-white flex items-center justify-center text-lg">
              🤖
            </div>

            <div className="text-center">
              <p className="font-semibold text-gray-800">
                AI Assistant
              </p>
              <p className="text-sm text-gray-400">
                Ask me anything
              </p>
            </div>

          </div>

        </div>
      )}

      {/* MESSAGES */}
      {messages.length > 0 && (
        <div className="flex-1 overflow-y-auto py-6">
          <div className="max-w-3xl mx-auto px-4 space-y-6">

            {messages.map((msg) => (
              <Message
                key={msg.id}
                text={msg.content}
                sender={msg.role === "user" ? "user" : "bot"}
                time={msg.timestamp}
              />
            ))}

            {loading && (
              <div className="text-gray-400 text-sm animate-pulse">
                ● ● ●
              </div>
            )}

            <div ref={bottomRef} />

          </div>
        </div>
      )}

      {/* INPUT */}
      <InputArea onSend={sendMessage} />

    </div>
  );
}