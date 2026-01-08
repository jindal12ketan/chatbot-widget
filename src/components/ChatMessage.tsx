import type { Message } from "../store/chatStore";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
interface Props {
  message: Message;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`
   max-w-[75%] w-fit
    wrap-break-word
    px-4 py-2 rounded-xl text-sm
    ${
      isUser
        ? "ml-auto bg-teal-700 text-white"
        : "mr-auto bg-gray-100 text-gray-800"
    }
  `}
    >
      <div className="prose prose-sm max-w-none">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            table: ({ children }) => (
              <div className="overflow-x-auto">
                <table className="border border-gray-300 text-xs w-full">
                  {children}
                </table>
              </div>
            ),
            thead: ({ children }) => (
              <thead className="bg-gray-200">{children}</thead>
            ),
            th: ({ children }) => (
              <th className="border px-2 py-1 text-left font-semibold">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="border px-2 py-1">{children}</td>
            ),
          }}
        >
          {message.text}
        </ReactMarkdown>
      </div>
    </div>
  );
}
