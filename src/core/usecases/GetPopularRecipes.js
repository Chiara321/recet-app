// src/core/usecases/GetPopularRecipes.js
export class GetPopularRecipes {
  constructor(repository) {
    this.repository = repository;
  }

  async execute() {
    return await this.repository.getPopularRecipes();
  }
}