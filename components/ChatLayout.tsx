"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import ChatWindow from "./ChatWindow";

export default function ChatLayout() {
  const [chats, setChats] = useState([{ id: 1, name: "New Chat" }]);
  const [active, setActive] = useState(0);

  const addChat = () => {
    setChats([...chats, { id: Date.now(), name: "New Chat" }]);
    setActive(chats.length);
  };

  return (
    <div className="h-screen flex bg-gray-50">

      <Sidebar
        chats={chats}
        active={active}
        setActive={setActive}
        addChat={addChat}
      />

      <ChatWindow />

    </div>
  );
}