import React from "react";

const TypingIndicator = () => {
  return (
    <div className="flex items-center gap-2 px-4 text-white/70 text-sm italic animate-pulse">
      <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce delay-0" />
      <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce delay-150" />
      <span className="w-2 h-2 bg-white/50 rounded-full animate-bounce delay-300" />
      <span>AJAI is thinking...</span>
    </div>
  );
};

export default TypingIndicator;
