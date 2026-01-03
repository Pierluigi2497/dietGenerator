import React from "react";
import { Icons } from "../icons/Icons";

const Header = ({ onSettingsClick }) => {
  return (
    <div className="text-center mb-8 relative">
      <div className="inline-block">
        <h1
          className="text-4xl md:text-6xl font-bold mb-3 glow-text"
          style={{
            background:
              "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundSize: "200% 200%",
            animation: "gradientShift 3s ease infinite",
          }}
        >
          Diet Planner Pro
        </h1>
        <p className="text-indigo-300 text-sm md:text-base">
          Sistema intelligente di pianificazione alimentare
        </p>
      </div>

      <button
        onClick={onSettingsClick}
        className="absolute right-0 top-0 p-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
        aria-label="Impostazioni"
      >
        <Icons.Settings size={24} />
      </button>
    </div>
  );
};

export default Header;
