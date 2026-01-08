import type { Message } from "../store/chatStore";
import ReactMarkdown from "react-markdown";
interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`
        max-w-[75%] px-4 py-2 rounded-xl text-sm
        ${
          isUser
            ? "ml-auto bg-teal-700 text-white"
            : "mr-auto bg-gray-100 text-gray-800"
        }
      `}
    >
      <div className="prose prose-sm">
        <ReactMarkdown>{message.text}</ReactMarkdown>
      </div>
      {/* {message.text} */}
    </div>
  );
}
