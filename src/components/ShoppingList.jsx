import React from "react";
import { Icons } from "../icons/Icons";

const ShoppingList = ({ items }) => {
  return (
    <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-pink-900/40 to-purple-900/40 backdrop-blur-sm border border-pink-500/30 shadow-2xl">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 rounded-xl bg-gradient-to-br from-pink-600 to-purple-600 shadow-lg">
          <Icons.ShoppingCart size={20} />
        </div>
        <h3 className="text-xl font-bold text-pink-200">Lista della Spesa</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="p-3 rounded-lg bg-dark-light/50 border border-pink-500/20 hover:border-pink-400/40 transition-all"
          >
            <span className="text-pink-400 mr-2">☐</span>
            <span className="text-pink-100">{item.name}</span>
            <span className="text-pink-400/70 text-sm ml-2">
              ({item.quantity})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingList;
