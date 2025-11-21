// src/core/data/models/RecipeModel.js

export class RecipeModel {
  static fromApi(apiData) {
    const ingredients = [];

    // TheMealDB API tiene hasta 20 ingredientes
    for (let i = 1; i <= 20; i++) {
      const ingredient = apiData[`strIngredient${i}`];
      const measure = apiData[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          name: ingredient.trim(),
          measure: measure ? measure.trim() : '',
          checked: false,
        });
      }
    }

    return new RecipeModel({
      id: apiData.idMeal,
      name: apiData.strMeal,
      category: apiData.strCategory,
      area: apiData.strArea,
      instructions: apiData.strInstructions,
      thumbnail: apiData.strMealThumb,
      tags: apiData.strTags,
      ingredients,
      isFavorite: false,
    });
  }

  constructor({
    id,
    name,
    category,
    area,
    instructions,
    thumbnail,
    tags,
    ingredients,
    isFavorite = false,
  }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.area = area;
    this.instructions = instructions;
    this.thumbnail = thumbnail;
    this.tags = tags;
    this.ingredients = ingredients;
    this.isFavorite = isFavorite;
  }

  // 🔧 Este método faltaba y causa el error
  static toEntity(model) {
    return {
      id: model.id,
      name: model.name,
      category: model.category,
      area: model.area,
      instructions: model.instructions,
      thumbnail: model.thumbnail,
      tags: model.tags,
      ingredients: model.ingredients,
      isFavorite: model.isFavorite,
    };
  }
}
