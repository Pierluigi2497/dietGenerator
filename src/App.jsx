import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import SettingsPanel from "./components/SettingsPanel";
import RecipeSourceSelector from "./components/RecipeSourceSelector";
import MealCard from "./components/MealCard";
import ShoppingList from "./components/ShoppingList";
import ExportButton from "./components/ExportButton";
import { Icons } from "./icons/Icons";
import { MEALS_DATABASE } from "./data/meals";
import {
  calculateDailyCalories,
  calculateProteinTarget,
  balanceMainIngredients,
  filterMealsByIngredients,
  generateShoppingList,
} from "./utils/calculations";
import { saveToStorage, loadFromStorage } from "./utils/storage";
import { fetchWeeklyRecipes, validateAPIKey } from "./utils/recipeAPI";
import { fetchWeeklyMealsFromDB, validateMealDBAPI } from "./utils/mealDBAPI";
const App = () => {
  // Stati principali
  const [mealPlan, setMealPlan] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [editMode, setEditMode] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showProfileEdit, setShowProfileEdit] = useState(false);
  const [recipeSource, setRecipeSource] = useState("internal"); // 'internal' o 'external'
  const [apiKeyValid, setApiKeyValid] = useState(null);
  const [externalMeals, setExternalMeals] = useState({ pranzo: [], cena: [] });
  const [isLoadingRecipes, setIsLoadingRecipes] = useState(false);

  // Dati utente
  const [userData, setUserData] = useState({
    weight: 60,
    height: 165,
    age: 25,
    goal: "massa muscolare",
  });

  // Ingredienti da evitare
  const [avoidedIngredients, setAvoidedIngredients] = useState([
    "funghi",
    "tonno",
    "piselli",
  ]);
  const [newIngredient, setNewIngredient] = useState("");

  // Carica dati da localStorage all'avvio
  useEffect(() => {
    const savedUser = loadFromStorage("userData");
    const savedAvoid = loadFromStorage("avoidedIngredients");
    const savedSource = loadFromStorage("recipeSource");

    if (savedUser) setUserData(savedUser);
    if (savedAvoid) setAvoidedIngredients(savedAvoid);
    if (savedSource) setRecipeSource(savedSource);
  }, []);

  // Salva dati nel localStorage
  useEffect(() => {
    saveToStorage("userData", userData);
  }, [userData]);

  useEffect(() => {
    saveToStorage("avoidedIngredients", avoidedIngredients);
  }, [avoidedIngredients]);

  useEffect(() => {
    saveToStorage("recipeSource", recipeSource);
  }, [recipeSource]);

  // Valida API key quando si cambia sorgente
  useEffect(() => {
    if (recipeSource === "external") {
      handleTestAPI();
    }
  }, [recipeSource]);

  // Calcoli derivati
  const dailyCalories = calculateDailyCalories(userData);
  const proteinGrams = calculateProteinTarget(userData.weight);

  // Handlers per profilo
  const handleUpdateUserData = (field, value) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const handleToggleProfileEdit = () => {
    setShowProfileEdit(!showProfileEdit);
  };

  // Handlers per ingredienti da evitare
  const handleAddIngredient = () => {
    if (
      newIngredient.trim() &&
      !avoidedIngredients.includes(newIngredient.trim().toLowerCase())
    ) {
      setAvoidedIngredients([
        ...avoidedIngredients,
        newIngredient.trim().toLowerCase(),
      ]);
      setNewIngredient("");
    }
  };

  const handleRemoveIngredient = (ingredient) => {
    setAvoidedIngredients(avoidedIngredients.filter((i) => i !== ingredient));
  };

  // Handler cambio sorgente ricette
  const handleSourceChange = (source) => {
    setRecipeSource(source);
    setMealPlan(null); // Reset piano quando cambi sorgente
  };

  // Test connessione API
  const handleTestAPI = async () => {
    setIsLoadingRecipes(true);
    const isValid = await validateAPIKey();
    setApiKeyValid(isValid);

    if (isValid) {
      // Precarica ricette esterne
      const recipes = await fetchWeeklyRecipes(avoidedIngredients);
      setExternalMeals(recipes);
    }

    setIsLoadingRecipes(false);
  };

  // Genera piano settimanale
  const handleGenerateMealPlan = async () => {
    const days = [
      "Lunedì",
      "Martedì",
      "Mercoledì",
      "Giovedì",
      "Venerdì",
      "Sabato",
      "Domenica",
    ];
    const plan = {};

    let lunchMeals, dinnerMeals;

    if (recipeSource === "themealdb") {
      setIsLoadingRecipes(true);
      const recipes = await fetchWeeklyMealsFromDB();
      setExternalMeals(recipes);
      lunchMeals = recipes.pranzo;
      dinnerMeals = recipes.cena;
      setIsLoadingRecipes(false);
    } else {
      if (recipeSource === "external") {
        if (!apiKeyValid) {
          alert(
            "⚠️ API non configurata! Usa il database interno o configura l'API.",
          );
          return;
        }

        setIsLoadingRecipes(true);

        // Fetch ricette esterne se non già caricate
        if (
          externalMeals.pranzo.length === 0 ||
          externalMeals.cena.length === 0
        ) {
          const recipes = await fetchWeeklyRecipes(avoidedIngredients);
          setExternalMeals(recipes);
          lunchMeals = recipes.pranzo;
          dinnerMeals = recipes.cena;
        } else {
          lunchMeals = externalMeals.pranzo;
          dinnerMeals = externalMeals.cena;
        }

        setIsLoadingRecipes(false);

        if (lunchMeals.length < 7 || dinnerMeals.length < 7) {
          alert(
            "⚠️ Non ci sono abbastanza ricette dall'API. Prova con il database interno.",
          );
          return;
        }
      } else {
        // Usa database interno
        lunchMeals = filterMealsByIngredients(
          MEALS_DATABASE.pranzo,
          avoidedIngredients,
        );
        dinnerMeals = filterMealsByIngredients(
          MEALS_DATABASE.cena,
          avoidedIngredients,
        );

        if (lunchMeals.length < 7 || dinnerMeals.length < 7) {
          alert(
            "⚠️ Non ci sono abbastanza pasti disponibili con le restrizioni attuali!",
          );
          return;
        }
      }
    }

    // Bilancia ingredienti (NUOVO: evita duplicati stesso giorno)
    const weekPlan = balanceMainIngredients(lunchMeals, dinnerMeals, 7);

    days.forEach((day, idx) => {
      const { lunch, dinner } = weekPlan[idx];
      plan[day] = {
        pranzo: lunch,
        cena: dinner,
        totalCalories: lunch.calories + dinner.calories,
        totalProtein: lunch.protein + dinner.protein,
      };
    });

    setMealPlan(plan);
    setShowConfirm(true);
    setEditMode(null);
  };

  // Rigenera singolo pasto
  const handleRegenerateMeal = (day, mealType) => {
    const mealsSource =
      recipeSource === "external"
        ? mealType === "pranzo"
          ? externalMeals.pranzo
          : externalMeals.cena
        : MEALS_DATABASE[mealType];

    const filtered = filterMealsByIngredients(mealsSource, avoidedIngredients);

    // Ottieni l'ingrediente principale dell'altro pasto del giorno
    const otherMealType = mealType === "pranzo" ? "cena" : "pranzo";
    const otherMealIngredient = mealPlan[day][otherMealType].mainIngredient;

    // Conta ingredienti già usati nella settimana
    const usedIngredients = {};
    Object.values(mealPlan).forEach((dayMeals) => {
      const main = dayMeals[mealType].mainIngredient;
      usedIngredients[main] = (usedIngredients[main] || 0) + 1;
    });

    // Filtra: max 3 occorrenze E diverso dall'altro pasto del giorno
    const validMeals = filtered.filter(
      (meal) =>
        ((usedIngredients[meal.mainIngredient] || 0) < 3 ||
          meal.mainIngredient === mealPlan[day][mealType].mainIngredient) &&
        meal.mainIngredient !== otherMealIngredient, // ← NUOVO
    );

    const newMeal =
      validMeals.length > 0
        ? validMeals[Math.floor(Math.random() * validMeals.length)]
        : filtered.filter((m) => m.mainIngredient !== otherMealIngredient)[0] ||
          filtered[0];

    const updatedPlan = { ...mealPlan };
    updatedPlan[day][mealType] = newMeal;
    updatedPlan[day].totalCalories =
      updatedPlan[day].pranzo.calories + updatedPlan[day].cena.calories;
    updatedPlan[day].totalProtein =
      updatedPlan[day].pranzo.protein + updatedPlan[day].cena.protein;
    setMealPlan(updatedPlan);
  };

  // Handlers per edit mode
  const handleStartEdit = (mealId) => {
    setEditMode(mealId);
  };

  const handleConfirmEdit = (day, mealType) => {
    handleRegenerateMeal(day, mealType);
    setEditMode(null);
  };

  const handleCancelEdit = () => {
    setEditMode(null);
  };

  // Particelle decorative
  const FloatingParticles = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-20">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-indigo-400"
          style={{
            width: Math.random() * 4 + 2 + "px",
            height: Math.random() * 4 + 2 + "px",
            left: Math.random() * 100 + "%",
            top: Math.random() * 100 + "%",
            animation: `float ${Math.random() * 3 + 2}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div
      className="min-h-screen p-4 md:p-8"
      style={{
        background: "linear-gradient(135deg, #0a0e27 0%, #1a1f3a 100%)",
      }}
    >
      <FloatingParticles />

      <div className="max-w-6xl mx-auto relative z-10">
        <Header onSettingsClick={() => setShowSettings(!showSettings)} />

        {showSettings && (
          <>
            <SettingsPanel
              avoidedIngredients={avoidedIngredients}
              newIngredient={newIngredient}
              onNewIngredientChange={setNewIngredient}
              onAddIngredient={handleAddIngredient}
              onRemoveIngredient={handleRemoveIngredient}
            />

            <RecipeSourceSelector
              recipeSource={recipeSource}
              onSourceChange={handleSourceChange}
              apiKeyValid={apiKeyValid}
              onTestAPI={handleTestAPI}
            />
          </>
        )}

        <ProfileCard
          userData={userData}
          dailyCalories={dailyCalories}
          proteinGrams={proteinGrams}
          isEditing={showProfileEdit}
          onToggleEdit={handleToggleProfileEdit}
          onUpdateField={handleUpdateUserData}
        />

        {!mealPlan && (
          <div className="text-center mb-8">
            <button
              onClick={handleGenerateMealPlan}
              disabled={isLoadingRecipes}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:via-purple-500 hover:to-pink-500 text-white font-bold text-lg shadow-2xl hover:shadow-indigo-500/50 transition-all transform hover:scale-105 flex items-center gap-3 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ animation: "glow 2s ease-in-out infinite" }}
            >
              {isLoadingRecipes ? (
                <>
                  <Icons.RefreshCw size={24} className="animate-spin" />
                  Caricamento ricette...
                </>
              ) : (
                <>
                  <Icons.Calendar size={24} />
                  Genera Dieta Settimanale
                </>
              )}
            </button>
            <p className="text-indigo-400/70 text-sm mt-4">
              ℹ️ Ogni ingrediente max 3-4 volte/settimana • No duplicati stesso
              giorno
            </p>
            {recipeSource === "external" && (
              <p className="text-purple-400/70 text-xs mt-2">
                🌍Usando API esterna: {externalMeals.pranzo.length} pranzi,{" "}
                {externalMeals.cena.length} cene disponibili
              </p>
            )}
          </div>
        )}
        {mealPlan && (
          <div className="space-y-4 mb-8">
            {Object.entries(mealPlan).map(([day, meals]) => (
              <MealCard
                key={day}
                day={day}
                meals={meals}
                editMode={editMode}
                onStartEdit={handleStartEdit}
                onConfirmEdit={handleConfirmEdit}
                onCancelEdit={handleCancelEdit}
              />
            ))}

            {showConfirm && (
              <div className="flex gap-4 justify-center flex-wrap">
                <ExportButton
                  mealPlan={mealPlan}
                  userData={userData}
                  dailyCalories={dailyCalories}
                  proteinGrams={proteinGrams}
                  avoidedIngredients={avoidedIngredients}
                  shoppingList={generateShoppingList(mealPlan)}
                />
                <button
                  onClick={() => {
                    handleGenerateMealPlan();
                    setShowConfirm(true);
                  }}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold shadow-2xl hover:shadow-indigo-500/50 transition-all transform hover:scale-105 flex items-center gap-2"
                >
                  <Icons.RefreshCw size={20} />
                  Rigenera Tutto
                </button>
              </div>
            )}

            <ShoppingList items={generateShoppingList(mealPlan)} />
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-indigo-400/70 text-sm border-t border-indigo-500/20 pt-6">
          <p className="mb-1">
            💪 Sistema di pianificazione alimentare intelligente
          </p>
          <p className="mb-1">
            📖 Ricette da:{" "}
            {recipeSource === "internal"
              ? "Database Interno"
              : "Spoonacular API"}
          </p>
          <p>🚀 Bilanciamento automatico • No duplicati stesso giorno</p>
        </div>
      </div>
    </div>
  );
};
export default App;
