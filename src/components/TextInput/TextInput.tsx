import React from "react";
import { useFontStore } from "../../stores/fontStore";

const TextInput: React.FC = () => {
  const { text, setText } = useFontStore();

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleQuickText = (quickText: string) => {
    setText(quickText);
  };

  const quickTexts = [
    "Verb",
    "Typography",
    "Design",
    "Hello World",
    "ABCDEFGHIJK",
    "abcdefghijk",
    "1234567890",
  ];

  return (
    <div className="space-y-4">
      {/* Text Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Enter your text
        </label>
        <textarea
          value={text}
          onChange={handleTextChange}
          placeholder="Type something awesome..."
          className="w-full h-24 px-4 py-3 bg-white/80 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 transition-all duration-200 resize-none text-sm"
          maxLength={200}
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-gray-500">
            {text.length}/200 characters
          </span>
          {text.length > 0 && (
            <button
              onClick={() => setText("")}
              className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Quick Text Options */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Quick examples
        </label>
        <div className="grid grid-cols-2 gap-2">
          {quickTexts.map((quickText, index) => (
            <button
              key={index}
              onClick={() => handleQuickText(quickText)}
              className={`px-3 py-2 text-xs font-medium rounded-xl transition-all duration-200 ${
                text === quickText
                  ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm"
                  : "bg-white/60 text-gray-700 hover:bg-white hover:shadow-sm border border-gray-200"
              }`}
            >
              {quickText}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TextInput;
