/**
 * Integrazione con Spoonacular API
 */

const SPOONACULAR_API_KEY = "09060f2c3d904b068b1a4e3252fbd02f";
const BASE_URL = "https://api.spoonacular.com/recipes";

/**
 * Cerca ricette dall'API esterna
 */
export const searchRecipes = async (params = {}) => {
  const {
    query = "",
    cuisine = "mediterranean", // ← CAMBIATO: più ricette che 'italian'
    diet = "",
    excludeIngredients = [],
    number = 100, // ← AUMENTATO a 100
    minCalories = 300, // ← ABBASSATO
    maxCalories = 1800, // ← ALZATO
    minProtein = 15, // ← ABBASSATO
  } = params;

  try {
    const queryParams = new URLSearchParams({
      apiKey: SPOONACULAR_API_KEY,
      cuisine,
      number,
      addRecipeNutrition: true,
      minCalories,
      maxCalories,
      minProtein,
      sort: "random", // ← AGGIUNTO: randomizza risultati
      ...(query && { query }),
      ...(diet && { diet }),
      ...(excludeIngredients.length > 0 && {
        excludeIngredients: excludeIngredients.join(","),
      }),
    });

    const response = await fetch(`${BASE_URL}/complexSearch?${queryParams}`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    console.log(`📊 Ricette trovate: ${data.results?.length || 0}`); // Debug
    return data.results || [];
  } catch (error) {
    console.error("Errore fetch ricette esterne:", error);
    return [];
  }
};

/**
 * Fetch ricette per l'intera settimana
 */
export const fetchWeeklyRecipes = async (avoidedIngredients = []) => {
  try {
    // Prova diverse cucine per ottenere più varietà
    const cuisines = ["mediterranean", "italian", "european"];
    const allLunchRecipes = [];
    const allDinnerRecipes = [];

    for (const cuisine of cuisines) {
      const [lunchRecipes, dinnerRecipes] = await Promise.all([
        searchRecipes({
          cuisine,
          number: 50,
          minCalories: 600,
          maxCalories: 1200,
          minProtein: 20,
          excludeIngredients: avoidedIngredients,
        }),
        searchRecipes({
          cuisine,
          number: 50,
          minCalories: 800,
          maxCalories: 1500,
          minProtein: 30,
          excludeIngredients: avoidedIngredients,
        }),
      ]);

      allLunchRecipes.push(...lunchRecipes);
      allDinnerRecipes.push(...dinnerRecipes);
    }

    // Rimuovi duplicati per ID
    const uniqueLunch = Array.from(
      new Map(allLunchRecipes.map((r) => [r.id, r])).values(),
    );
    const uniqueDinner = Array.from(
      new Map(allDinnerRecipes.map((r) => [r.id, r])).values(),
    );

    console.log(
      `✅ Totale pranzi: ${uniqueLunch.length}, cene: ${uniqueDinner.length}`,
    );

    return {
      pranzo: uniqueLunch.map((r) => convertAPIRecipe(r, "pranzo")),
      cena: uniqueDinner.map((r) => convertAPIRecipe(r, "cena")),
    };
  } catch (error) {
    console.error("Errore fetch ricette settimanali:", error);
    return { pranzo: [], cena: [] };
  }
};

/**
 * Ottiene dettagli completi di una ricetta
 */
export const getRecipeDetails = async (id) => {
  try {
    const response = await fetch(
      `${BASE_URL}/${id}/information?apiKey=${SPOONACULAR_API_KEY}&includeNutrition=true`,
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Errore dettagli ricetta:", error);
    return null;
  }
};

/**
 * Converte ricetta API in formato interno
 */
export const convertAPIRecipe = (apiRecipe, mealType = "pranzo") => {
  const nutrition = apiRecipe.nutrition?.nutrients || [];
  const calories = nutrition.find((n) => n.name === "Calories")?.amount || 0;
  const protein = nutrition.find((n) => n.name === "Protein")?.amount || 0;

  const mainIngredient = extractMainIngredient(apiRecipe);

  const ingredients =
    apiRecipe.extendedIngredients?.map(
      (ing) =>
        `${ing.name} ${ing.amount ? Math.round(ing.amount) + ing.unit : ""}`,
    ) || [];

  return {
    name: apiRecipe.title,
    calories: Math.round(calories),
    protein: Math.round(protein),
    mainIngredient,
    ingredients: ingredients.slice(0, 8),
    source: "external",
    sourceUrl: apiRecipe.sourceUrl,
    image: apiRecipe.image,
    readyInMinutes: apiRecipe.readyInMinutes,
    servings: apiRecipe.servings,
  };
};

/**
 * Estrae l'ingrediente principale dalla ricetta
 */
const extractMainIngredient = (recipe) => {
  const title = recipe.title.toLowerCase();

  const mainIngredients = {
    chicken: "pollo",
    beef: "manzo",
    pork: "maiale",
    salmon: "salmone",
    tuna: "tonno",
    pasta: "pasta",
    spaghetti: "pasta",
    penne: "pasta",
    linguine: "pasta",
    fettuccine: "pasta",
    rice: "riso",
    risotto: "riso",
    turkey: "tacchino",
    fish: "pesce",
    cod: "pesce",
    "sea bass": "pesce",
    seabass: "pesce",
    bream: "pesce",
    egg: "uova",
    lentil: "legumi",
    bean: "legumi",
    chickpea: "legumi",
    pizza: "pizza",
    mushroom: "funghi",
    lamb: "agnello",
    duck: "anatra",
    shrimp: "gamberi",
    prawn: "gamberi",
    seafood: "pesce",
    tofu: "tofu",
    tempeh: "tofu",
    quinoa: "cereali",
    barley: "cereali",
    oats: "cereali",
  };

  // Cerca nel titolo
  for (const [eng, ita] of Object.entries(mainIngredients)) {
    if (title.includes(eng)) {
      return ita;
    }
  }

  // Controlla negli ingredienti
  const ingredients = recipe.extendedIngredients || [];
  for (const ing of ingredients.slice(0, 3)) {
    // Primi 3 ingredienti
    const ingName = ing.name.toLowerCase();
    for (const [eng, ita] of Object.entries(mainIngredients)) {
      if (ingName.includes(eng)) {
        return ita;
      }
    }
  }

  return "misto";
};

/**
 * Verifica se l'API key è valida
 */
export const validateAPIKey = async () => {
  if (!SPOONACULAR_API_KEY || SPOONACULAR_API_KEY === "your_api_key_here") {
    return false;
  }

  try {
    const response = await fetch(
      `${BASE_URL}/complexSearch?apiKey=${SPOONACULAR_API_KEY}&number=1`,
    );
    return response.ok;
  } catch {
    return false;
  }
};
