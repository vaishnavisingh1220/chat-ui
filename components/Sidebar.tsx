type Props = {
  chats: any[];
  active: number;
  setActive: (i: number) => void;
  addChat: () => void;
};

export default function Sidebar({
  chats,
  active,
  setActive,
  addChat,
}: Props) {
  return (
    <div className="w-72 h-screen flex flex-col bg-white">

      {/* HEADER */}
      <div className="p-5 text-lg font-semibold text-gray-800">
        🤖 AI Chat
      </div>

      {/* NEW CHAT */}
      <div className="px-4 pb-4">
        <button
          onClick={addChat}
          className="w-full py-2.5 rounded-xl text-sm 
          bg-gray-100 hover:bg-gray-200 transition"
        >
          + New Chat
        </button>
      </div>

      {/* CHAT LIST */}
      <div className="flex-1 overflow-y-auto px-3 space-y-1">

        {chats.map((chat, i) => (
          <div
            key={chat.id}
            onClick={() => setActive(i)}
            className={`px-4 py-2.5 rounded-lg cursor-pointer text-sm transition ${
              i === active
                ? "bg-gray-200 font-medium"
                : "hover:bg-gray-100"
            }`}
          >
            {chat.name}
          </div>
        ))}

      </div>

      {/* FOOTER */}
      <div className="p-4 text-xs text-gray-400">
        AI Assistant
      </div>

    </div>
  );
}