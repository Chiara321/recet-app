// src/utils/DependencyInjection.js
import { localDataSource } from '../core/data/datasources/LocalDataSource';
import { RemoteDataSource } from '../core/data/datasources/RemoteDataSource';
import { RecipeRepositoryImpl } from '../core/data/repositories/RecipeRepositoryImpl';
import { GetPopularRecipes } from '../core/usecases/GetPopularRecipes';
import { GetRecipeDetail } from '../core/usecases/GetRecipeDetail';
import { GetRecipesByCategory } from '../core/usecases/GetRecipesByCategory';
import { GetTopRatedRecipes } from '../core/usecases/GetTopRatedRecipes';
import { ManageFavorites } from '../core/usecases/ManageFavorites';
import { SearchRecipes } from '../core/usecases/SearchRecipes';

class DependencyContainer {
  constructor() {
    // Data sources
    this.remoteDataSource = new RemoteDataSource();
    this.localDataSource = localDataSource;

    // Repository
    this.recipeRepository = new RecipeRepositoryImpl(
      this.remoteDataSource,
      this.localDataSource
    );

    // Use cases
    this.getRecipesByCategory = new GetRecipesByCategory(this.recipeRepository);
    this.getRecipeDetail = new GetRecipeDetail(this.recipeRepository);
    this.searchRecipes = new SearchRecipes(this.recipeRepository);
    this.manageFavorites = new ManageFavorites(this.recipeRepository);
    this.getTopRatedRecipes = new GetTopRatedRecipes(this.recipeRepository);
    this.getPopularRecipes = new GetPopularRecipes(this.recipeRepository);
  }
}

export const dependencies = new DependencyContainer();