import React from "react";
import { BiSend } from "react-icons/bi";

const ChatInput = ({ value, onChange, onSend, hasTyped, setHasTyped }) => {
  return (
    <div className="fixed bottom-6 left-0 right-0 flex justify-center px-4 z-50">
      <div className="w-full max-w-3xl bg-[#1e1e1e]/70 backdrop-blur-md rounded-full flex items-center px-5 py-3 shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] border border-white/10 transition-all duration-300">
        <input
          type="text"
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            if (!hasTyped) setHasTyped(true);
          }}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && value.trim()) {
              onSend();
            }
          }}
          placeholder="Write your message here..."
          className="text-[15px] text-white placeholder:text-white/50 bg-transparent flex-1 outline-none border-none px-2"
        />

        <button
          onClick={onSend}
          disabled={!value.trim()}
          className={`ml-3 ${
            value.trim()
              ? "cursor-pointer bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500"
              : "cursor-not-allowed bg-gradient-to-r from-pink-700 via-red-400 to-yellow-600"
          } px-4 py-2 rounded-full text-sm font-semibold text-white hover:scale-105 transition-transform duration-200`}
        >
          <BiSend />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;