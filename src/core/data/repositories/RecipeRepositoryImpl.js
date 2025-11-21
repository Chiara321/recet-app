// src/core/data/repositories/RecipeRepositoryImpl.js
import { RecipeRepository } from '../../domain/repositories/RecipeRepository';
import { RecipeModel } from '../models/RecipeModel';

export class RecipeRepositoryImpl extends RecipeRepository {
  constructor(remoteDataSource, localDataSource) {
    super();
    this.remoteDataSource = remoteDataSource;
    this.localDataSource = localDataSource;
  }

  async getRecipesByCategory(category) {
    try {
      const recipesData = await this.remoteDataSource.fetchRecipesByCategory(category);
      return recipesData.map(data => {
        const recipe = RecipeModel.toEntity(data);
        recipe.isFavorite = this.localDataSource.isFavorite(recipe.id);
        return recipe;
      });
    } catch (error) {
      console.error('Repository error:', error);
      return [];
    }
  }

  async getRecipeDetail(id) {
    try {
      // Primero buscar en caché
      let recipeData = this.localDataSource.getCachedRecipe(id);
      
      if (!recipeData) {
        recipeData = await this.remoteDataSource.fetchRecipeDetail(id);
        if (recipeData) {
          this.localDataSource.cacheRecipe(recipeData);
        }
      }

      if (!recipeData) return null;

      const recipe = RecipeModel.toEntity(recipeData);
      recipe.isFavorite = this.localDataSource.isFavorite(recipe.id);
      return recipe;
    } catch (error) {
      console.error('Repository error:', error);
      return null;
    }
  }

  async searchRecipes(query) {
    try {
      const recipesData = await this.remoteDataSource.searchRecipes(query);
      return recipesData.map(data => {
        const recipe = RecipeModel.toEntity(data);
        recipe.isFavorite = this.localDataSource.isFavorite(recipe.id);
        return recipe;
      });
    } catch (error) {
      console.error('Repository error:', error);
      return [];
    }
  }

  async getTopRatedRecipes() {
    try {
      const recipes = await this.remoteDataSource.fetchRandomRecipes(6);
      return recipes.map(data => {
        const recipe = RecipeModel.toEntity(data);
        recipe.isFavorite = this.localDataSource.isFavorite(recipe.id);
        return recipe;
      });
    } catch (error) {
      console.error('Repository error:', error);
      return [];
    }
  }

  async getPopularRecipes() {
    try {
      const recipes = await this.remoteDataSource.fetchRandomRecipes(6);
      return recipes.map(data => {
        const recipe = RecipeModel.toEntity(data);
        recipe.isFavorite = this.localDataSource.isFavorite(recipe.id);
        return recipe;
      });
    } catch (error) {
      console.error('Repository error:', error);
      return [];
    }
  }

  getFavoriteRecipes() {
    return this.localDataSource.getFavorites();
  }

  toggleFavorite(recipe) {
    const recipeId = recipe.id || recipe.idMeal;
    
    if (!recipeId) {
      console.error('❌ No se puede hacer toggle sin ID');
      return false;
    }

    if (this.localDataSource.isFavorite(recipeId)) {
      this.localDataSource.removeFavorite(recipeId);
      return false; // Ya no es favorito
    } else {
      this.localDataSource.addFavorite(recipe);
      return true; // Ahora es favorito
    }
  }

  isFavorite(recipeId) {
    return this.localDataSource.isFavorite(recipeId);
  }
}