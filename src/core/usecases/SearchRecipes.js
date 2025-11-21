// src/core/usecases/SearchRecipes.js
export class SearchRecipes {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(query) {
    if (!query || query.trim().length === 0) {
      return [];
    }
    return await this.repository.searchRecipes(query);
  }
}