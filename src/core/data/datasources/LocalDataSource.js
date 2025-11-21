// src/core/data/datasources/LocalDataSource.js
export class LocalDataSource {
  constructor() {
    this.favorites = new Map(); // Solo en memoria
    this.cachedRecipes = new Map();
  }

  /**
   * Normaliza una receta para que tenga TODAS las propiedades necesarias
   * sin importar de dónde venga (API directa o transformada)
   */
  normalizeRecipe(recipe) {
    // Si ya tiene strMealThumb, viene directo de la API
    if (recipe.strMealThumb) {
      return {
        ...recipe,
        // Agregar propiedades alternativas por compatibilidad
        id: recipe.idMeal,
        name: recipe.strMeal,
        image: recipe.strMealThumb,
        thumbnail: recipe.strMealThumb,
        isFavorite: true
      };
    }
    
    // Si tiene 'image', viene transformado (como desde HomeScreen)
    // Necesitamos preservar/reconstruir las propiedades de la API
    return {
      idMeal: recipe.id || recipe.idMeal,
      strMeal: recipe.name || recipe.strMeal,
      strMealThumb: recipe.image || recipe.strMealThumb || recipe.thumbnail,
      strCategory: recipe.category || recipe.strCategory,
      strArea: recipe.cuisine || recipe.area || recipe.strArea,
      strInstructions: recipe.instructions || recipe.strInstructions,
      strTags: recipe.tags || recipe.strTags,
      // Propiedades transformadas para compatibilidad
      id: recipe.id || recipe.idMeal,
      name: recipe.name || recipe.strMeal,
      image: recipe.image || recipe.strMealThumb || recipe.thumbnail,
      thumbnail: recipe.image || recipe.strMealThumb || recipe.thumbnail,
      category: recipe.category || recipe.strCategory,
      cuisine: recipe.cuisine || recipe.area || recipe.strArea,
      area: recipe.area || recipe.cuisine || recipe.strArea,
      ingredients: recipe.ingredients || [],
      isFavorite: true
    };
  }

  getFavorites() {
    return Array.from(this.favorites.values());
  }

  addFavorite(recipe) {
    const normalized = this.normalizeRecipe(recipe);
    const id = normalized.id || normalized.idMeal;
    
    if (!id) {
      console.error('❌ No se puede agregar favorito sin ID:', recipe);
      return false;
    }

    this.favorites.set(id, normalized);
    return true;
  }

  removeFavorite(recipeId) {
    return this.favorites.delete(recipeId);
  }

  isFavorite(recipeId) {
    return this.favorites.has(recipeId);
  }

  cacheRecipe(recipe) {
    const normalized = this.normalizeRecipe(recipe);
    const id = normalized.id || normalized.idMeal;
    if (id) {
      this.cachedRecipes.set(id, normalized);
    }
  }

  getCachedRecipe(recipeId) {
    return this.cachedRecipes.get(recipeId);
  }

  clearCache() {
    this.cachedRecipes.clear();
  }
}

// Singleton instance - UNA SOLA INSTANCIA EN MEMORIA
export const localDataSource = new LocalDataSource();