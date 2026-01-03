import React from "react";
import { Icons } from "../icons/Icons";

const MealCard = ({
  day,
  meals,
  editMode,
  onStartEdit,
  onConfirmEdit,
  onCancelEdit,
}) => {
  return (
    <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-sm border border-indigo-500/30 shadow-xl hover:shadow-2xl hover:shadow-indigo-500/20 transition-all">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <span className="text-2xl">📅</span>
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {day}
          </span>
        </h3>
        <div className="px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600/30 to-purple-600/30 border border-indigo-400/30">
          <span className="text-indigo-200 text-sm font-semibold">
            {meals.totalCalories} kcal | {meals.totalProtein}g prot
          </span>
        </div>
      </div>

      {/* Pranzo */}
      <div className="mb-4 p-4 rounded-xl bg-dark-light/50 border-l-4 border-indigo-500">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🍝</span>
              <span className="text-indigo-400 font-bold text-sm">PRANZO</span>
              <span className="text-xs text-indigo-500/70 ml-2">
                ({meals.pranzo.mainIngredient})
              </span>
            </div>
            <p className="text-indigo-100 font-semibold mb-2">
              {meals.pranzo.name}
            </p>
            <p className="text-indigo-300 text-sm mb-2">
              {meals.pranzo.calories} kcal | {meals.pranzo.protein}g proteine
            </p>
            <p className="text-indigo-400/70 text-xs italic">
              → {meals.pranzo.ingredients.join(", ")}
            </p>
          </div>
          {editMode === `${day}-pranzo` ? (
            <div className="flex gap-2">
              <button
                onClick={() => onConfirmEdit(day, "pranzo")}
                className="p-2 rounded-lg bg-green-600 hover:bg-green-500 transition-all shadow-lg"
                aria-label="Conferma"
              >
                <Icons.Check size={16} />
              </button>
              <button
                onClick={onCancelEdit}
                className="p-2 rounded-lg bg-red-600 hover:bg-red-500 transition-all shadow-lg"
                aria-label="Annulla"
              >
                <Icons.X size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onStartEdit(`${day}-pranzo`)}
              className="p-2 rounded-lg bg-indigo-600/50 hover:bg-indigo-600 border border-indigo-400/30 transition-all"
              aria-label="Cambia pasto"
            >
              <Icons.RefreshCw size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Cena */}
      <div className="p-4 rounded-xl bg-dark-light/50 border-l-4 border-purple-500">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🍽️</span>
              <span className="text-purple-400 font-bold text-sm">CENA</span>
              <span className="text-xs text-purple-500/70 ml-2">
                ({meals.cena.mainIngredient})
              </span>
            </div>
            <p className="text-purple-100 font-semibold mb-2">
              {meals.cena.name}
            </p>
            <p className="text-purple-300 text-sm mb-2">
              {meals.cena.calories} kcal | {meals.cena.protein}g proteine
            </p>
            <p className="text-purple-400/70 text-xs italic">
              → {meals.cena.ingredients.join(", ")}
            </p>
          </div>
          {editMode === `${day}-cena` ? (
            <div className="flex gap-2">
              <button
                onClick={() => onConfirmEdit(day, "cena")}
                className="p-2 rounded-lg bg-green-600 hover:bg-green-500 transition-all shadow-lg"
                aria-label="Conferma"
              >
                <Icons.Check size={16} />
              </button>
              <button
                onClick={onCancelEdit}
                className="p-2 rounded-lg bg-red-600 hover:bg-red-500 transition-all shadow-lg"
                aria-label="Annulla"
              >
                <Icons.X size={16} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onStartEdit(`${day}-cena`)}
              className="p-2 rounded-lg bg-purple-600/50 hover:bg-purple-600 border border-purple-400/30 transition-all"
              aria-label="Cambia pasto"
            >
              <Icons.RefreshCw size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MealCard;
