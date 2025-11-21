// src/core/usecases/ManageFavorites.js
export class ManageFavorites {
  constructor(repository) {
    this.repository = repository;
  }

  getFavorites() {
    return this.repository.getFavoriteRecipes();
  }

  toggleFavorite(recipe) {
    const recipeId = recipe.id || recipe.idMeal;
    if (!recipeId) {
      console.error('❌ ManageFavorites: No se puede hacer toggle sin ID');
      return false;
    }
    return this.repository.toggleFavorite(recipe);
  }

  isFavorite(recipeId) {
    return this.repository.isFavorite(recipeId);
  }
}