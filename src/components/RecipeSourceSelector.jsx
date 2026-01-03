import React from "react";
import { Icons } from "../icons/Icons";

const RecipeSourceSelector = ({
  recipeSource,
  onSourceChange,
  apiKeyValid,
  onTestAPI,
}) => {
  return (
    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-purple-900/40 to-pink-900/40 backdrop-blur-sm border border-purple-500/30 shadow-2xl">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-purple-200">
        <span className="text-2xl">🌐</span>
        Sorgente Ricette
      </h3>

      <div className="space-y-4">
        {/* Opzione Database Interno */}
        <label className="flex items-center gap-3 p-4 rounded-xl bg-dark-light/50 border border-purple-500/20 hover:border-purple-400/40 transition-all cursor-pointer">
          <input
            type="radio"
            name="recipeSource"
            value="internal"
            checked={recipeSource === "internal"}
            onChange={(e) => onSourceChange(e.target.value)}
            className="w-5 h-5 text-purple-600 focus:ring-purple-500"
          />
          <div className="flex-1">
            <div className="text-purple-100 font-semibold">
              Database Interno
            </div>
            <div className="text-purple-400 text-sm">
              25+ ricette italiane pre-selezionate e bilanciate
            </div>
          </div>
          <span className="text-2xl">📁</span>
        </label>
        {/* Opzione API Esterna */}
        <label className="flex items-center gap-3 p-4 rounded-xl bg-dark-light/50 border border-purple-500/20 hover:border-purple-400/40 transition-all cursor-pointer">
          <input
            type="radio"
            name="recipeSource"
            value="external"
            checked={recipeSource === "external"}
            onChange={(e) => onSourceChange(e.target.value)}
            className="w-5 h-5 text-purple-600 focus:ring-purple-500"
          />
          <div className="flex-1">
            <div className="text-purple-100 font-semibold flex items-center gap-2">
              API Esterna (Spoonacular)
              {apiKeyValid === true && (
                <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                  ✓ Connessa
                </span>
              )}
              {apiKeyValid === false && (
                <span className="text-xs bg-red-500/20 text-red-300 px-2 py-1 rounded">
                  ✗ Non configurata
                </span>
              )}
            </div>
            <div className="text-purple-400 text-sm">
              Migliaia di ricette internazionali (richiede API key gratuita)
            </div>
          </div>
          <span className="text-2xl">🌍</span>
        </label>
        // Aggiungi opzione TheMealDB
        <label className="flex items-center gap-3 p-4 rounded-xl bg-dark-light/50 border border-purple-500/20 hover:border-purple-400/40 transition-all cursor-pointer">
          <input
            type="radio"
            name="recipeSource"
            value="themealdb"
            checked={recipeSource === "themealdb"}
            onChange={(e) => onSourceChange(e.target.value)}
            className="w-5 h-5 text-purple-600 focus:ring-purple-500"
          />
          <div className="flex-1">
            <div className="text-purple-100 font-semibold flex items-center gap-2">
              TheMealDB API (GRATUITA)
              <span className="text-xs bg-green-500/20 text-green-300 px-2 py-1 rounded">
                ✓ Nessun limite
              </span>
            </div>
            <div className="text-purple-400 text-sm">
              Oltre 300 ricette internazionali • 100% gratuito • No API key
            </div>
          </div>
          <span className="text-2xl">🍔</span>
        </label>
        {recipeSource === "external" && (
          <div className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/30">
            <p className="text-purple-300 text-sm mb-3">
              <strong>📝 Setup API Spoonacular:</strong>
            </p>
            <ol className="text-purple-400 text-sm space-y-2 mb-3">
              <li>
                1. Vai su{" "}
                <a
                  href="https://spoonacular.com/food-api"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-300 underline hover:text-purple-200"
                >
                  spoonacular.com/food-api
                </a>
              </li>
              <li>2. Crea un account gratuito (150 richieste/giorno)</li>
              <li>3. Copia la tua API key</li>
              <li>
                4. Incolla nel file{" "}
                <code className="bg-purple-900/40 px-2 py-1 rounded">
                  src/utils/recipeAPI.js
                </code>
              </li>
            </ol>
            <button
              onClick={onTestAPI}
              className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all flex items-center gap-2"
            >
              <Icons.RefreshCw size={16} />
              Testa Connessione API
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeSourceSelector;
