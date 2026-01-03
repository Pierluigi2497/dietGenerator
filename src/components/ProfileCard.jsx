import React from "react";
import { Icons } from "../icons/Icons";

const ProfileCard = ({
  userData,
  dailyCalories,
  proteinGrams,
  isEditing,
  onToggleEdit,
  onUpdateField,
}) => {
  return (
    <div className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 backdrop-blur-sm border border-indigo-500/30 shadow-2xl hover:shadow-indigo-500/20 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-lg">
            <Icons.Dumbbell />
          </div>
          <h2 className="text-2xl font-bold text-indigo-200">Profilo Utente</h2>
        </div>
        <button
          onClick={onToggleEdit}
          className="p-2 rounded-lg bg-indigo-600/50 hover:bg-indigo-600 border border-indigo-400/30 transition-all"
          aria-label={isEditing ? "Salva modifiche" : "Modifica profilo"}
        >
          <Icons.Edit size={20} />
        </button>
      </div>

      {isEditing ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-indigo-300 text-sm mb-1 block">
              Età (anni)
            </label>
            <input
              type="number"
              value={userData.age}
              onChange={(e) =>
                onUpdateField("age", parseInt(e.target.value) || 0)
              }
              className="w-full px-4 py-2 rounded-lg bg-dark-light/50 border border-indigo-500/30 text-indigo-100 focus:outline-none focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="text-indigo-300 text-sm mb-1 block">
              Peso (kg)
            </label>
            <input
              type="number"
              value={userData.weight}
              onChange={(e) =>
                onUpdateField("weight", parseInt(e.target.value) || 0)
              }
              className="w-full px-4 py-2 rounded-lg bg-dark-light/50 border border-indigo-500/30 text-indigo-100 focus:outline-none focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="text-indigo-300 text-sm mb-1 block">
              Altezza (cm)
            </label>
            <input
              type="number"
              value={userData.height}
              onChange={(e) =>
                onUpdateField("height", parseInt(e.target.value) || 0)
              }
              className="w-full px-4 py-2 rounded-lg bg-dark-light/50 border border-indigo-500/30 text-indigo-100 focus:outline-none focus:border-indigo-400"
            />
          </div>
          <div>
            <label className="text-indigo-300 text-sm mb-1 block">
              Obiettivo
            </label>
            <select
              value={userData.goal}
              onChange={(e) => onUpdateField("goal", e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-dark-light/50 border border-indigo-500/30 text-indigo-100 focus:outline-none focus:border-indigo-400"
            >
              <option value="massa muscolare">Massa Muscolare</option>
              <option value="dimagrimento">Dimagrimento</option>
              <option value="mantenimento">Mantenimento</option>
              <option value="ricomposizione">Ricomposizione Corporea</option>
            </select>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Età", value: `${userData.age} anni`, icon: "🎂" },
            { label: "Peso", value: `${userData.weight} kg`, icon: "⚖️" },
            { label: "Altezza", value: `${userData.height} cm`, icon: "📏" },
            { label: "Obiettivo", value: userData.goal, icon: "🎯" },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-dark-light/50 border border-indigo-500/20 hover:border-indigo-400/40 transition-all"
            >
              <div className="text-2xl mb-2">{item.icon}</div>
              <div className="text-indigo-400 text-xs mb-1">{item.label}</div>
              <div className="text-indigo-100 font-semibold text-sm">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t border-indigo-500/20 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 border border-indigo-400/30">
          <div className="text-indigo-300 text-sm mb-1">🔥 Target calorico</div>
          <div className="text-2xl font-bold text-indigo-100">
            ~{dailyCalories} kcal/giorno
          </div>
        </div>
        <div className="p-4 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-400/30">
          <div className="text-purple-300 text-sm mb-1">💪 Proteine target</div>
          <div className="text-2xl font-bold text-purple-100">
            ~{proteinGrams}g/giorno
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
