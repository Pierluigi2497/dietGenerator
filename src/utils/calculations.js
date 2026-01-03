/**
 * Calcola il fabbisogno calorico giornaliero
 */
export const calculateDailyCalories = (userData) => {
  const bmr =
    10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5;
  return Math.round(bmr * 1.55 * 1.15);
};

/**
 * Calcola il target proteico giornaliero
 */
export const calculateProteinTarget = (weight) => {
  return Math.round(weight * 2);
};

/**
 * Bilancia gli ingredienti principali nella settimana
 * AGGIORNATO: Evita ingredienti duplicati nello stesso giorno
 */
export const balanceMainIngredients = (
  lunchMeals,
  dinnerMeals,
  daysCount = 7,
) => {
  const weekPlan = [];
  const ingredientCount = {};
  const availableLunches = [...lunchMeals];
  const availableDinners = [...dinnerMeals];

  for (let day = 0; day < daysCount; day++) {
    let lunch, dinner;
    let attempts = 0;
    const maxAttempts = 50;

    // Seleziona pranzo
    do {
      const validLunches = availableLunches.filter(
        (meal) => (ingredientCount[meal.mainIngredient] || 0) < 3,
      );

      if (validLunches.length === 0) {
        // Reset contatori se tutti superano il limite
        Object.keys(ingredientCount).forEach(
          (key) => (ingredientCount[key] = 0),
        );
        lunch =
          availableLunches[Math.floor(Math.random() * availableLunches.length)];
      } else {
        lunch = validLunches[Math.floor(Math.random() * validLunches.length)];
      }
      attempts++;
    } while (attempts < maxAttempts);

    // Seleziona cena DIVERSA dal pranzo
    attempts = 0;
    do {
      const validDinners = availableDinners.filter(
        (meal) =>
          (ingredientCount[meal.mainIngredient] || 0) < 3 &&
          meal.mainIngredient !== lunch.mainIngredient, // ← NUOVO: No duplicati stesso giorno
      );

      if (validDinners.length === 0) {
        // Se non ci sono cene valide, cerca almeno una diversa dal pranzo
        const differentDinners = availableDinners.filter(
          (meal) => meal.mainIngredient !== lunch.mainIngredient,
        );

        if (differentDinners.length > 0) {
          dinner =
            differentDinners[
              Math.floor(Math.random() * differentDinners.length)
            ];
        } else {
          // Ultimo fallback: qualsiasi cena
          dinner =
            availableDinners[
              Math.floor(Math.random() * availableDinners.length)
            ];
        }
      } else {
        dinner = validDinners[Math.floor(Math.random() * validDinners.length)];
      }
      attempts++;
    } while (
      dinner.mainIngredient === lunch.mainIngredient &&
      attempts < maxAttempts
    );

    // Aggiorna contatori
    ingredientCount[lunch.mainIngredient] =
      (ingredientCount[lunch.mainIngredient] || 0) + 1;
    ingredientCount[dinner.mainIngredient] =
      (ingredientCount[dinner.mainIngredient] || 0) + 1;

    weekPlan.push({ lunch, dinner });
  }

  return weekPlan;
};

/**
 * Filtra pasti in base agli ingredienti da evitare
 */
export const filterMealsByIngredients = (mealList, avoidedIngredients) => {
  return mealList.filter((meal) => {
    // Controlla ingrediente principale
    if (
      avoidedIngredients.some((avoided) =>
        meal.mainIngredient.toLowerCase().includes(avoided.toLowerCase()),
      )
    ) {
      return false;
    }

    // Controlla lista ingredienti
    return !meal.ingredients.some((ingredient) =>
      avoidedIngredients.some((avoided) =>
        ingredient.toLowerCase().includes(avoided.toLowerCase()),
      ),
    );
  });
};

/**
 * Genera lista della spesa da piano pasti
 */
export const generateShoppingList = (mealPlan) => {
  if (!mealPlan) return [];

  const ingredients = {};
  Object.values(mealPlan).forEach((day) => {
    [...day.pranzo.ingredients, ...day.cena.ingredients].forEach((ing) => {
      ingredients[ing] = (ingredients[ing] || 0) + 1;
    });
  });

  return Object.entries(ingredients)
    .map(([name, count]) => ({
      name,
      quantity: count > 1 ? `${count}x` : "1x",
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};
