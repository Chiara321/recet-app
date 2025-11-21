// src/core/domain/entities/Recipe.js
export class Recipe {
  constructor({
    id,
    name,
    category,
    area,
    instructions,
    thumbnail,
    tags,
    ingredients,
    isFavorite = false
  }) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.area = area;
    this.instructions = instructions;
    this.thumbnail = thumbnail;
    this.tags = tags ? tags.split(',').map(t => t.trim()) : [];
    this.ingredients = ingredients || [];
    this.isFavorite = isFavorite;
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
    return this;
  }
}