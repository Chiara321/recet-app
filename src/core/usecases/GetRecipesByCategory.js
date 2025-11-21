// src/core/usecases/GetRecipesByCategory.js
export class GetRecipesByCategory {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(category) {
    return await this.repository.getRecipesByCategory(category);
  }
}