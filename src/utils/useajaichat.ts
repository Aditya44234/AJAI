import { useState } from "react";

const useAjaiChat = () => {
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const fetchAjaiReply = async (conversationHistory: any[]) => {
    try {
      const res = await fetch("/api/ajai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationHistory }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.reply || `HTTP error! status: ${res.status}`);
      }

      return data.reply;
    } catch (err) {
      console.error("Error fetching AI reply:", err);
      throw err;
    }
  };

  const sendMessage = async (userInput: string) => {
    if (!userInput.trim()) return;

    // Clear any previous errors
    setError(null);

    const userMsg = { role: "user", content: userInput };
    const newMessages = [...messages, userMsg];

    // Add user message to UI immediately
    setMessages(newMessages);
    setIsTyping(true);

    try {
      // Convert messages to the format expected by the API
      const conversationHistory = newMessages.map(msg => ({
        role: msg.role,
        content: msg.content
      }));

      const ajaiReply = await fetchAjaiReply(conversationHistory);
      const aiMsg = { role: "assistant", content: ajaiReply };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error("Error in sendMessage:", err);
      setError(err.message || "Failed to get response from AI. Please try again.");

      // Add error message to chat
      const errorMsg = {
        role: "assistant",
        content: "Sorry, I encountered an error. Please try again."
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearError = () => setError(null);

  return { messages, isTyping, sendMessage, error, clearError };
};

export default useAjaiChat;