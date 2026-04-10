type Props = {
  text: string;
  sender: "user" | "bot";
  time: string;
};

export default function Message({ text, sender, time }: Props) {
  const isUser = sender === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      } px-4 animate-fadeIn`}
    >
      {/* 🤖 BOT AVATAR */}
      {!isUser && (
        <div className="w-8 h-8 mr-2 rounded-full bg-gray-200 flex items-center justify-center">
          🤖
        </div>
      )}

      <div className="flex flex-col max-w-[70%]">

        {/* 💬 MESSAGE BUBBLE */}
        <div
          className={`px-4 py-2 rounded-xl text-sm break-words whitespace-pre-wrap ${
            isUser
              ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white self-end"
              : "bg-gray-100 text-gray-800 shadow-sm"
          }`}
        >
          {text}
        </div>

        {/* 🕒 TIME */}
        <span
          className={`text-[10px] text-gray-400 mt-1 ${
            isUser ? "text-right" : "text-left"
          }`}
        >
          {time}
        </span>

      </div>

      {/* 👤 USER AVATAR */}
      {isUser && (
        <div className="w-8 h-8 ml-2 rounded-full 
          bg-gradient-to-r from-blue-500 to-purple-500 
          text-white flex items-center justify-center">
          V
        </div>
      )}
    </div>
  );
}