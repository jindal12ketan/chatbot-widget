import { create } from "zustand";

export interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatState {
  messages: Message[];
  isLoading: boolean;
  addMessage: (message: Omit<Message, "id" | "timestamp">) => void;
  setLoading: (loading: boolean) => void;
  clearHistory: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: "1",
      text: "Hi there 👋",
      sender: "bot",
      timestamp: new Date(),
    },
    {
      id: "2",
      text: "Welcome to our website. Ask us anything 🎉",
      sender: "bot",
      timestamp: new Date(),
    },
  ],
  isLoading: false,
  addMessage: (message) =>
    set((state) => ({
      messages: [
        ...state.messages,
        {
          ...message,
          id: Date.now().toString() + Math.random(),
          timestamp: new Date(),
        },
      ],
    })),
  setLoading: (loading) => set({ isLoading: loading }),
  clearHistory: () =>
    set({
      messages: [
        {
          id: "1",
          text: "Hi there 👋",
          sender: "bot",
          timestamp: new Date(),
        },
        {
          id: "2",
          text: "Welcome to our website. Ask us anything 🎉",
          sender: "bot",
          timestamp: new Date(),
        },
      ],
    }),
}));
