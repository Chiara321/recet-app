// src/utils/ManageFavorites.js

import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorites_recipes';

export const manageFavorites = {
  async getFavorites() {
    try {
      const data = await AsyncStorage.getItem(FAVORITES_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error cargando favoritos:', error);
      return [];
    }
  },

  async toggleFavorite(recipe) {
    try {
      const current = await manageFavorites.getFavorites();
      const exists = current.find((r) => r.id === recipe.id);

      let updated;
      if (exists) {
        updated = current.filter((r) => r.id !== recipe.id);
      } else {
        // 🔧 Normalizamos el objeto antes de guardarlo
        const normalized = {
          id: recipe.id || recipe.idMeal,
          name: recipe.name || recipe.strMeal,
          category: recipe.category || recipe.strCategory || '',
          area: recipe.area || recipe.strArea || '',
          instructions: recipe.instructions || recipe.strInstructions || '',
          thumbnail:
            recipe.thumbnail ||
            recipe.strMealThumb ||
            recipe.image ||
            recipe.thumb ||
            null,
          ingredients:
            recipe.ingredients ||
            Array.from({ length: 20 }, (_, i) => {
              const ingredient = recipe[`strIngredient${i + 1}`];
              const measure = recipe[`strMeasure${i + 1}`];
              if (ingredient && ingredient.trim()) {
                return {
                  name: ingredient.trim(),
                  measure: measure ? measure.trim() : '',
                };
              }
              return null;
            }).filter(Boolean),
          isFavorite: true,
        };

        updated = [...current, normalized];
      }

      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.error('Error guardando favorito:', error);
    }
  },

  async isFavorite(recipeId) {
    const favs = await manageFavorites.getFavorites();
    return favs.some((r) => r.id === recipeId);
  },
};

