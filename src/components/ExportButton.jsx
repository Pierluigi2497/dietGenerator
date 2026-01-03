import React from "react";
import { Icons } from "../icons/Icons";

const ExportButton = ({
  mealPlan,
  userData,
  dailyCalories,
  proteinGrams,
  avoidedIngredients,
  shoppingList,
}) => {
  const exportToHTML = () => {
    const htmlContent = `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Piano Alimentare Settimanale</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'JetBrains Mono', monospace;
      background: linear-gradient(135deg, #0a0e27, #1a1f3a);
      color: #e0e7ff;
      padding: 20mm;
      font-size: 11pt;
    }
    .header { 
      text-align: center; 
      margin-bottom: 30px; 
      border-bottom: 3px solid #6366f1;
      padding-bottom: 20px;
    }
    .header h1 { 
      font-size: 28pt; 
      color: #a78bfa;
      margin-bottom: 10px;
    }
    .stats { 
      background: rgba(99,102,241,0.1);
      padding: 15px; 
      margin: 20px 0;
      border: 2px solid #6366f1;
      border-radius: 12px;
    }
    .day { 
      margin: 20px 0; 
      padding: 15px;
      background: rgba(26,31,58,0.8);
      border-left: 4px solid #8b5cf6;
      border-radius: 8px;
    }
    .day-title { 
      font-size: 16pt; 
      font-weight: bold; 
      margin-bottom: 12px;
      color: #a78bfa;
    }
    .meal { 
      margin: 12px 0 12px 20px;
    }
    .meal-type { 
      color: #8b5cf6; 
      font-weight: bold;
    }
    .ingredients {
      font-size: 9pt;
      color: #c4b5fd;
      margin-left: 10px;
      font-style: italic;
    }
    .shopping { 
      margin-top: 40px; 
      padding-top: 30px;
      border-top: 3px solid #6366f1;
      page-break-before: always;
    }
    .shopping h2 { 
      margin-bottom: 20px;
      color: #a78bfa;
      font-size: 20pt;
    }
    .shopping-item { 
      margin: 8px 0;
      padding: 8px;
      background: rgba(99,102,241,0.1);
      border-radius: 6px;
    }
    .footer {
      margin-top: 40px;
      text-align: center;
      font-size: 9pt;
      color: #a78bfa;
      border-top: 2px solid #6366f1;
      padding-top: 15px;
    }
    @media print {
      body { background: white; color: black; }
      .header h1 { color: #6366f1; }
      .stats, .day, .shopping-item { background: #f5f5ff; border-color: #6366f1; }
      .day { border-left-color: #8b5cf6; }
      .day-title, .meal-type, .shopping h2 { color: #6366f1; }
      .ingredients, .footer { color: #666; }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>📋 PIANO ALIMENTARE SETTIMANALE</h1>
    <p>Generato il: ${new Date().toLocaleDateString("it-IT")}</p>
  </div>

  <div class="stats">
    <p><strong>👤 PROFILO:</strong> Età ${userData.age} anni | Peso ${userData.weight}kg | Altezza ${userData.height}cm</p>
    <p><strong>🎯 OBIETTIVO:</strong> ${userData.goal.toUpperCase()}</p>
    <p><strong>📊 TARGET GIORNALIERO:</strong> ~${dailyCalories} kcal | ~${proteinGrams}g proteine</p>
    <p><strong>🚫 INGREDIENTI EVITATI:</strong> ${avoidedIngredients.join(", ")}</p>
  </div>

  ${Object.entries(mealPlan)
    .map(
      ([day, meals]) => `
    <div class="day">
      <div class="day-title">📅 ${day.toUpperCase()}</div>
      <div class="meal">
        <span class="meal-type">🍝 PRANZO:</span> ${meals.pranzo.name} (${meals.pranzo.calories} kcal, ${meals.pranzo.protein}g prot)
        <div class="ingredients">→ ${meals.pranzo.ingredients.join(", ")}</div>
      </div>
      <div class="meal">
        <span class="meal-type">🍽️ CENA:</span> ${meals.cena.name} (${meals.cena.calories} kcal, ${meals.cena.protein}g prot)
        <div class="ingredients">→ ${meals.cena.ingredients.join(", ")}</div>
      </div>
      <div style="margin-top: 12px; font-size: 10pt; color: #a78bfa;">
        <strong>📈 TOTALE GIORNO:</strong> ${meals.totalCalories} kcal | ${meals.totalProtein}g proteine
      </div>
    </div>
  `,
    )
    .join("")}

  <div class="shopping">
    <h2>🛒 LISTA DELLA SPESA</h2>
    ${shoppingList
      .map(
        (item) => `
      <div class="shopping-item">☐ ${item.name} - Quantità: ${item.quantity}</div>
    `,
      )
      .join("")}
  </div>

  <div class="footer">
    <p>💪 Piano alimentare personalizzato per obiettivo: ${userData.goal}</p>
    <p>💧 Ricorda di bere almeno 2-3 litri di acqua al giorno</p>
    <p>📖 Ricette ispirate da GialloZafferano, Cookaround e altre fonti italiane</p>
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `dieta_settimanale_${new Date().toISOString().split("T")[0]}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={exportToHTML}
      className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white font-bold shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105 flex items-center gap-2"
    >
      <Icons.FileDown size={20} />
      Conferma ed Esporta HTML
    </button>
  );
};

export default ExportButton;
