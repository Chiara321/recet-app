// src/core/usecases/GetRecipeDetail.js
export class GetRecipeDetail {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(id) {
    return await this.repository.getRecipeDetail(id);
  }
}