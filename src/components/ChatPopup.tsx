import { useState } from "react";
import ChatMessage from "./ChatMessage";
import { HiArrowLeft, HiXMark } from "react-icons/hi2";
import { useChatStore } from "../store/chatStore";
import { sendChatMessage } from "../services/chatApi";
import greenhouseLogo from "../assets/greenhouseLogo.png";

interface Props {
  onClose: () => void;
  onBack: () => void;
}

export default function ChatPopup({ onClose, onBack }: Props) {
  const { messages, isLoading, addMessage, setLoading } = useChatStore();
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");

    // Add user message
    addMessage({ text: userMessage, sender: "user" });
    setLoading(true);

    try {
      // Prepare history for API (role/content format)
      const history: Array<{ role: string; content: string }> = [];
      for (let i = 2; i < messages.length; i++) {
        const msg = messages[i];
        history.push({
          role: msg.sender === "user" ? "user" : "assistant",
          content: msg.text,
        });
      }

      // Send message to API
      const response = await sendChatMessage(userMessage, history);

      // Add bot response
      addMessage({ text: response, sender: "bot" });
    } catch (error) {
      addMessage({
        text: "Sorry, I encountered an error. Please try again.",
        sender: "bot",
      });
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        fixed bottom-1/5 right-5 z-50
        w-90 h-130
        bg-white rounded-xl
        shadow-2xl
        flex flex-col
        animate-slide-up
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-teal-700 text-white px-4 py-3 rounded-t-xl">
        {/* Back button */}
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-sm font-medium"
          >
            <HiArrowLeft className="text-lg" />
            Back
          </button>
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden">
            <img
              src={greenhouseLogo}
              alt="Greenhouse"
              className="w-6 h-6 object-contain"
            />
          </div>
        </div>
        <span className="font-semibold">Hi there 👋</span>
        <button onClick={onClose} className="text-lg">
          <HiXMark className="text-2xl" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-3 overflow-y-auto space-y-2">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        {isLoading && (
          <div className="flex items-center space-x-1 text-gray-500 text-sm">
            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
            <div
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.1s" }}
            ></div>
            <div
              className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !isLoading && sendMessage()}
          placeholder="Enter your message..."
          disabled={isLoading}
          className="
            flex-1 px-4 py-2
            border rounded-full
            focus:outline-none focus:ring-2 focus:ring-teal-600
            disabled:bg-gray-100 disabled:cursor-not-allowed
          "
        />
        <button
          onClick={sendMessage}
          disabled={isLoading || !input.trim()}
          className="
            bg-teal-700 text-white
            w-10 h-10 rounded-full
            flex items-center justify-center
            disabled:bg-gray-400 disabled:cursor-not-allowed
          "
        >
          ➤
        </button>
      </div>
    </div>
  );
}
