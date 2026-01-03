import React from "react";
import { Icons } from "../icons/Icons";

const SettingsPanel = ({
  avoidedIngredients,
  newIngredient,
  onNewIngredientChange,
  onAddIngredient,
  onRemoveIngredient,
}) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onAddIngredient();
    }
  };

  return (
    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-sm border border-indigo-500/30 shadow-2xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-200">
        <Icons.Ban size={20} />
        Ingredienti da Evitare
      </h3>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newIngredient}
          onChange={(e) => onNewIngredientChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Aggiungi ingrediente..."
          className="flex-1 px-4 py-2 rounded-lg bg-dark-light/50 border border-indigo-500/30 text-indigo-100 placeholder-indigo-400/50 focus:outline-none focus:border-indigo-400 transition-colors"
        />
        <button
          onClick={onAddIngredient}
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
        >
          <Icons.Plus size={16} />
          Aggiungi
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {avoidedIngredients.map((ingredient) => (
          <div
            key={ingredient}
            className="px-3 py-2 rounded-lg bg-red-500/20 border border-red-500/40 text-red-200 flex items-center gap-2 group hover:bg-red-500/30 transition-all"
          >
            <Icons.Ban size={14} />
            {ingredient}
            <button
              onClick={() => onRemoveIngredient(ingredient)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label={`Rimuovi ${ingredient}`}
            >
              <Icons.Trash size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsPanel;
