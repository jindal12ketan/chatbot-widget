import { useState } from "react";
import { HiChatBubbleLeftRight } from "react-icons/hi2";
// import ChatPopup from "./ChatPopup";
import ChatWelcome from "./ChatWelcome";
import ChatPopup from "./ChatPopup";
import { useChatStore } from "../store/chatStore";

export default function ChatWidget() {
  const [openWelcome, setOpenWelcome] = useState(false);
  const [openChat, setOpenChat] = useState(false);
  const { clearHistory } = useChatStore();
  return (
    <>
      {openWelcome && (
        <ChatWelcome
          onStartChat={() => {
            setOpenChat(true);
            setOpenWelcome(false);
          }}
          onClose={() => {
            setOpenWelcome(false);
            clearHistory();
          }}
        />
      )}
      {openChat && (
        <ChatPopup
          onClose={() => {
            setOpenChat(false);
            clearHistory();
          }}
          onBack={() => {
            setOpenChat(false);
            setOpenWelcome(true);
          }}
        />
      )}
      {!openWelcome && !openChat && (
        <div className="relative">
          <button
            onClick={() => setOpenWelcome(true)}
            className="
                fixed right-0 top-1/2 z-50
                -translate-y-1/2 -rotate-90
                origin-bottom-right
                bg-blue-400 text-white
                px-6 py-2
                rounded-tl-[30px] rounded-tr-xl
                shadow-lg
                font-semibold
                "
          >
            {/* Badge Icon */}
            <span
              className="
        absolute -top-3 -left-3
        w-9 h-9
        bg-teal-600
        rounded-full
        flex items-center justify-center
        shadow-md
        rotate-90
      "
            >
              <HiChatBubbleLeftRight className="text-white text-lg" />
            </span>

            <span>Chat with us</span>
          </button>
        </div>
      )}
    </>
  );
}
