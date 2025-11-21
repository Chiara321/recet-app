// src/core/data/datasources/RemoteDataSource.js
import { API_CONFIG } from '../../../config/constants';
import { RecipeModel } from '../models/RecipeModel';

export class RemoteDataSource {
  async fetchRecipesByCategory(category) {
    try {
      const categoryMap = {
        'rapido': 'Pasta',
        'dulce': 'Dessert',
        'salado': 'Beef',
        'saludable': 'Vegetarian'
      };

      const apiCategory = categoryMap[category] || 'Seafood';
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.FILTER_BY_CATEGORY}?c=${apiCategory}`
      );
      
      const data = await response.json();
      
      if (!data.meals) return [];

      // Obtener detalles completos de cada receta
      const detailedRecipes = await Promise.all(
        data.meals.slice(0, 10).map(meal => this.fetchRecipeDetail(meal.idMeal))
      );

      return detailedRecipes.filter(recipe => recipe !== null);
    } catch (error) {
      console.error('Error fetching recipes by category:', error);
      return [];
    }
  }

  async fetchRecipeDetail(id) {
    try {
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.MEAL_DETAIL}?i=${id}`
      );
      
      const data = await response.json();
      
      if (!data.meals || data.meals.length === 0) return null;

      return RecipeModel.fromApi(data.meals[0]);
    } catch (error) {
      console.error('Error fetching recipe detail:', error);
      return null;
    }
  }

  async searchRecipes(query) {
    try {
      const response = await fetch(
        `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.SEARCH}?s=${query}`
      );
      
      const data = await response.json();
      
      if (!data.meals) return [];

      return data.meals.map(meal => RecipeModel.fromApi(meal));
    } catch (error) {
      console.error('Error searching recipes:', error);
      return [];
    }
  }

  async fetchRandomRecipes(count = 10) {
    try {
      const promises = Array(count).fill(null).map(() =>
        fetch(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.RANDOM}`)
          .then(res => res.json())
          .then(data => data.meals ? RecipeModel.fromApi(data.meals[0]) : null)
      );

      const recipes = await Promise.all(promises);
      return recipes.filter(recipe => recipe !== null);
    } catch (error) {
      console.error('Error fetching random recipes:', error);
      return [];
    }
  }
}