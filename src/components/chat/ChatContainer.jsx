import React, { useEffect, useRef, useState } from "react";
import { BiChevronDown } from "react-icons/bi";
import ChatBubble from "./ChatBubble";
import TypingIndicator from "./TypingIndicator";

const ChatContainer = ({ messages, isTyping }) => {
  const messagesEndRef = useRef(null);
  const containerRef = useRef(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setShowScrollButton(!isNearBottom);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const container = containerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div
        ref={containerRef}
        className="px-4 py-6 overflow-y-auto flex flex-col gap-4 backdrop-blur-md rounded-xl h-full max-h-[60vh] scroll-smooth hide-scrollbar"
      >
        {messages.map((msg, idx) => (
          <ChatBubble key={idx} role={msg.role} message={msg.content} />
        ))}

        {isTyping && <TypingIndicator />}

        {/* Invisible element to scroll to */}
        <div ref={messagesEndRef} />
      </div>

      {/* Scroll to bottom button */}
      {showScrollButton && (
        <button
          onClick={scrollToBottom}
          className="absolute bottom-4 right-4 bg-white/10 backdrop-blur-md hover:bg-white/20 rounded-full p-3 text-white/80 hover:text-white transition-all duration-200 shadow-lg border border-white/20"
          aria-label="Scroll to bottom"
        >
          <BiChevronDown className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

export default ChatContainer;