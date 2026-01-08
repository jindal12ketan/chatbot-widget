import {
  HiPaperAirplane,
  HiEllipsisVertical,
  HiHome,
  HiUserCircle,
  HiXMark,
} from "react-icons/hi2";
import { BsChatDots } from "react-icons/bs";
import greenhouseLogo from "../assets/greenhouseLogo.png";

export default function ChatWelcome({
  onStartChat,
  onClose,
}: {
  onStartChat: () => void;
  onClose: () => void;
}) {
  return (
    <div className="fixed bottom-1/5 right-5 z-50">
      <div
        className="
        w-90 h-100
        bg-white rounded-xl
        shadow-2xl
        flex flex-col
        animate-slideIn
        overflow-hidden
        animate-slide-up
      "
      >
        {/* HEADER */}
        <div className="bg-teal-700 px-4 pt-4 pb-6">
          {/* Top Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center overflow-hidden">
                <img
                  src={greenhouseLogo}
                  alt="Greenhouse"
                  className="w-6 h-6 object-contain"
                />
              </div>

              <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center -ml-2">
                <HiUserCircle className="text-gray-600 text-2xl" />
              </div>
            </div>

            <button aria-label="Menu">
              <HiEllipsisVertical className="text-white text-xl" />
            </button>
          </div>

          {/* Text */}
          <h2 className="text-white text-2xl font-bold mt-6">
            Hi there <span className="inline-block animate-wave">👋</span>
          </h2>
          <p className="text-white text-sm mt-2">
            Welcome to our website. Ask us anything 🎉
          </p>
        </div>

        {/* CTA */}
        <div className="p-4 flex-1">
          <button
            onClick={onStartChat}
            className="
            w-full bg-white rounded-xl shadow
            px-4 py-4
            flex items-center justify-between
            border hover:bg-gray-50
            transition
          "
          >
            <div className="text-left">
              <p className="font-semibold">Chat with us</p>
              <p className="text-sm text-gray-500">We reply immediately</p>
            </div>

            <HiPaperAirplane className="text-teal-600 text-xl" />
          </button>
        </div>

        {/* BOTTOM NAV */}
        <div className="border-t flex justify-around py-3">
          <button className="flex flex-col items-center text-teal-600 text-sm">
            <HiHome className="text-xl mb-1" />
            Home
          </button>

          <button
            onClick={onStartChat}
            className="flex flex-col items-center text-teal-600 text-sm"
          >
            <BsChatDots className="text-xl mb-1" />
            Chat
          </button>
        </div>
        {/* ❌ CLOSE BUTTON (belongs here) */}
      </div>
      <button
        onClick={onClose}
        className="absolute
        -bottom-16 right-0
          w-12 h-12
          rounded-full
          bg-teal-700 text-white
          flex items-center justify-center
          shadow-lg
        "
        aria-label="Close chat"
      >
        <HiXMark className="text-2xl" />
      </button>
    </div>
  );
}
