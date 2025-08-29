import { GiArtificialIntelligence, GiPlanetCore } from "react-icons/gi";
import { FaFacebookF } from "react-icons/fa";
import { MdSportsKabaddi } from "react-icons/md";
import { IoCodeSlash } from "react-icons/io5";

import ChatContainer from "@/components/chat/ChatContainer";
import ChatInput from "@/components/chat/ChatInput";
import useAjaiChat from "@/utils/useajaichat";
import { useState } from "react";

const cardData = [
  { text: "What is Coding?\nHow can we learn it", icon: <IoCodeSlash /> },
  {
    text: "What is the red\nplanet of the Solar System?",
    icon: <GiPlanetCore />,
  },
  { text: "Who is the founder\nof Facebook?", icon: <FaFacebookF /> },
  { text: "How would you kick\nthe buddy?", icon: <MdSportsKabaddi /> },
];

const Index = () => {
  const [inputVal, setinputVal] = useState("");
  const [hasTyped, sethasTyped] = useState(false);
  const { messages, isTyping, sendMessage, error, clearError } = useAjaiChat();

  const handleSend = async () => {
    await sendMessage(inputVal);
    setinputVal("");
    sethasTyped(true);
  };

  return (
    <div className="relative w-screen min-h-screen max-h-screen bg-gradient-to-br from-[#140808] via-[#1a0e0e] to-[#291b1b] text-white flex flex-col items-center px-4 pt-10 pb-[120px] overflow-hidden">
      {/* Header - Centered for initial view, left-aligned for chat */}
      {!hasTyped ? (
        <div className="flex justify-center mb-10">
          <h1 className="flex items-center justify-center gap-3 text-5xl font-extrabold tracking-wide text-white/90 drop-shadow-lg">
            <GiArtificialIntelligence className="text-pink-500 text-6xl drop-shadow-md" />
            AJAI
          </h1>
        </div>
      ) : (
        <div className="absolute top-10 left-4 z-10">
          <h1 className="flex items-center gap-3 text-3xl font-extrabold tracking-wide text-white/90 drop-shadow-lg">
            <GiArtificialIntelligence className="text-pink-500 text-4xl drop-shadow-md" />
            AJAI
          </h1>
        </div>
      )}

      {/* Cards */}
      {!hasTyped && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-6xl">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="relative bg-[#291b1b]/80 backdrop-blur-md rounded-xl p-6 h-[22vh] shadow-[0_0_12px_rgba(224,247,250,0.2)] hover:shadow-[0_0_20px_rgba(224,247,250,0.4)] transition-shadow duration-300 cursor-pointer"
              onClick={() => {
                setinputVal(card.text.replace(/\n/g, " "));
                handleSend();
              }}
            >
              <p className="text-[17px] whitespace-pre-line leading-relaxed text-white/80">
                {card.text}
              </p>
              <div className="absolute bottom-3 right-4 text-white/60 text-xl">
                {card.icon}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chat Thread */}
      {hasTyped && (
        <div className="w-full max-w-4xl mt-10 flex flex-col flex-1 min-h-0">
          <div className="backdrop-blur-md rounded-xl p-4 flex-1 min-h-0 overflow-hidden">
            <ChatContainer messages={messages} isTyping={isTyping} />
          </div>

          {/* Error Display */}
          {error && (
            <div className="mt-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-200 text-sm">
              <div className="flex items-center justify-between">
                <span>⚠️ {error}</span>
                <button
                  onClick={clearError}
                  className="ml-2 text-red-300 hover:text-red-100 text-lg"
                >
                  ×
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Chat Input */}
      <ChatInput
        value={inputVal}
        onChange={setinputVal}
        onSend={handleSend}
        hasTyped={hasTyped}
        setHasTyped={sethasTyped}
        // onKeyPress={handleKeyPress}
      />

      {/* Footer - Always visible below input */}
      <div className="fixed bottom-20 left-0 right-0 flex justify-center px-4 pb-4 z-40">
        <div className="last-mssg max-w-3xl">
          <p className="text-center text-sm text-white/60 italic">
            AJAI is learning—sometimes it gets things wrong. But every mistake
            is a step toward getting smarter.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
