// src/core/usecases/GetTopRatedRecipes.js
export class GetTopRatedRecipes {
  constructor(repository) {
    this.repository = repository;
  }

  async execute() {
    return await this.repository.getTopRatedRecipes();
  }
}