interface ChatRequest {
  question: string;
  top_k?: number;
  history?: Array<{ role: string; content: string }>;
}

interface ChatResponse {
  answer: string;
  // Add other response fields as per your API
}

export const sendChatMessage = async (
  question: string,
  history: Array<{ role: string; content: string }> = []
): Promise<string> => {
  try {
    const response = await fetch(
      "https://formally-doorless-deegan.ngrok-free.dev/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          top_k: 8,
          history,
        } as ChatRequest),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to send message");
    }

    const data: ChatResponse = await response.json();
    return data.answer;
  } catch (error) {
    console.error("Chat API Error:", error);
    throw error;
  }
};
