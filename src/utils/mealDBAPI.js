/**
 * Integrazione con TheMealDB API (100% gratuito)
 * https://www.themealdb.com/api.php
 */

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

/**
 * Cerca ricette per categoria
 */
export const searchMealsByCategory = async (category = "Chicken") => {
  try {
    const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
    const data = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error("Errore TheMealDB:", error);
    return [];
  }
};

/**
 * Ottieni dettagli ricetta
 */
export const getMealDetails = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
    const data = await response.json();
    return data.meals?.[0] || null;
  } catch (error) {
    console.error("Errore dettagli TheMealDB:", error);
    return null;
  }
};

/**
 * Cerca ricette random
 */
export const getRandomMeals = async (count = 10) => {
  const meals = [];
  for (let i = 0; i < count; i++) {
    try {
      const response = await fetch(`${BASE_URL}/random.php`);
      const data = await response.json();
      if (data.meals?.[0]) {
        meals.push(data.meals[0]);
      }
    } catch (error) {
      console.error("Errore random meal:", error);
    }
  }
  return meals;
};

/**
 * Fetch ricette per settimana
 */
export const fetchWeeklyMealsFromDB = async () => {
  try {
    const categories = [
      "Chicken",
      "Beef",
      "Pork",
      "Seafood",
      "Pasta",
      "Vegetarian",
    ];
    const allMeals = [];

    for (const category of categories) {
      const meals = await searchMealsByCategory(category);
      const detailedMeals = await Promise.all(
        meals.slice(0, 10).map((meal) => getMealDetails(meal.idMeal)),
      );
      allMeals.push(...detailedMeals.filter(Boolean));
    }

    // Aggiungi random per varietà
    const randomMeals = await getRandomMeals(20);
    allMeals.push(...randomMeals);

    const converted = allMeals.map((m) => convertMealDBRecipe(m));

    return {
      pranzo: converted.filter((_, i) => i % 2 === 0).slice(0, 30),
      cena: converted.filter((_, i) => i % 2 === 1).slice(0, 30),
    };
  } catch (error) {
    console.error("Errore fetch TheMealDB:", error);
    return { pranzo: [], cena: [] };
  }
};

/**
 * Converte ricetta TheMealDB in formato interno
 */
const convertMealDBRecipe = (meal) => {
  // Estrai ingredienti
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${ingredient} ${measure || ""}`.trim());
    }
  }

  const mainIngredient = extractMainIngredientFromMealDB(meal);

  return {
    name: meal.strMeal,
    calories: estimateCalories(meal), // Stima (TheMealDB non ha nutrizionali)
    protein: estimateProtein(mainIngredient),
    mainIngredient,
    ingredients: ingredients.slice(0, 8),
    source: "themealdb",
    sourceUrl: meal.strSource || meal.strYoutube,
    image: meal.strMealThumb,
    readyInMinutes: 30, // Default
    servings: 4,
  };
};

/**
 * Estrae ingrediente principale
 */
const extractMainIngredientFromMealDB = (meal) => {
  const category = meal.strCategory?.toLowerCase() || "";
  const title = meal.strMeal?.toLowerCase() || "";

  const mapping = {
    chicken: "pollo",
    beef: "manzo",
    pork: "maiale",
    seafood: "pesce",
    pasta: "pasta",
    lamb: "agnello",
    vegetarian: "legumi",
    vegan: "legumi",
  };

  for (const [eng, ita] of Object.entries(mapping)) {
    if (category.includes(eng) || title.includes(eng)) {
      return ita;
    }
  }

  return "misto";
};

/**
 * Stima calorie (approssimativo)
 */
const estimateCalories = (meal) => {
  const category = meal.strCategory?.toLowerCase() || "";

  const calorieMap = {
    chicken: 850,
    beef: 950,
    pork: 920,
    seafood: 780,
    pasta: 900,
    vegetarian: 650,
    dessert: 1200,
  };

  for (const [key, cal] of Object.entries(calorieMap)) {
    if (category.includes(key)) {
      return cal + Math.floor(Math.random() * 200 - 100); // Varia ±100
    }
  }

  return 850;
};

/**
 * Stima proteine
 */
const estimateProtein = (mainIngredient) => {
  const proteinMap = {
    pollo: 55,
    manzo: 60,
    maiale: 50,
    pesce: 45,
    tacchino: 58,
    pasta: 25,
    riso: 22,
    legumi: 35,
    uova: 40,
  };

  return proteinMap[mainIngredient] || 30;
};

export const validateMealDBAPI = async () => {
  try {
    const response = await fetch(`${BASE_URL}/random.php`);
    return response.ok;
  } catch {
    return false;
  }
};
