// services/TranslationService.js

class TranslationService {
  constructor() {
    this.cache = new Map();

    this.localApiUrl = 'http://10.205.94.220:5000/translate'; // Cambiar a la IP local

    // Traducciones predefinidas (instantáneas)
    this.commonTranslations = {
      // Categorías
      'Beef': 'Carne',
      'Chicken': 'Pollo',
      'Dessert': 'Postre',
      'Lamb': 'Cordero',
      'Miscellaneous': 'Varios',
      'Pasta': 'Pasta',
      'Pork': 'Cerdo',
      'Seafood': 'Mariscos',
      'Side': 'Acompañamiento',
      'Starter': 'Entrada',
      'Vegan': 'Vegano',
      'Vegetarian': 'Vegetariano',
      'Breakfast': 'Desayuno',
      'Goat': 'Cabra',

      // Países/Regiones
      'American': 'Americano',
      'British': 'Británico',
      'Canadian': 'Canadiense',
      'Chinese': 'Chino',
      'Croatian': 'Croata',
      'Dutch': 'Holandés',
      'Egyptian': 'Egipcio',
      'French': 'Francés',
      'Greek': 'Griego',
      'Indian': 'Indio',
      'Irish': 'Irlandés',
      'Italian': 'Italiano',
      'Jamaican': 'Jamaiquino',
      'Japanese': 'Japonés',
      'Kenyan': 'Keniata',
      'Malaysian': 'Malayo',
      'Mexican': 'Mexicano',
      'Moroccan': 'Marroquí',
      'Polish': 'Polaco',
      'Portuguese': 'Portugués',
      'Russian': 'Ruso',
      'Spanish': 'Español',
      'Thai': 'Tailandés',
      'Tunisian': 'Tunecino',
      'Turkish': 'Turco',
      'Unknown': 'Desconocido',
      'Vietnamese': 'Vietnamita',

      // Ingredientes más comunes
      'Salt': 'Sal',
      'Pepper': 'Pimienta',
      'Sugar': 'Azúcar',
      'Flour': 'Harina',
      'Butter': 'Manteca',
      'butter': 'manteca',
      'Oil': 'Aceite',
      'Olive Oil': 'Aceite de Oliva',
      'Water': 'Agua',
      'Milk': 'Leche',
      'Egg': 'Huevo',
      'Eggs': 'Huevos',
      'Cheese': 'Queso',
      'Garlic': 'Ajo',
      'Onion': 'Cebolla',
      'Tomato': 'Tomate',
      'Potato': 'Papa',
      'Rice': 'Arroz',
      'Bread': 'Pan',
      'bread': 'pan',
      'Lemon': 'Limón',
      'Lime': 'Lima',
      'Carrot': 'Zanahoria',
      'carrot': 'zanahoria',
      'Lettuce': 'Lechuga',
      'Avocado': 'Aguacate',
      'avocado': 'aguacate',
      'Leg': 'Pierna',
      'leg': 'Pierna',

      // Ingredientes adicionales
      'Apple': 'Manzana',
      'apple': 'manzana',
      'Chocolate': 'Chocolate',
      'chocolate': 'chocolate',
      'Banana': 'Banana',
      'banana': 'banana',
      'Peanut': 'Maní',
      'peanut': 'maní',

      // Preparaciones más comunes
      'Pie': 'Tarta',
      'pie': 'tarta',
      'Cookies': 'Galletitas',
      'cookies': 'galletitas',
      'Cake': 'Torta',
      'cake': 'torta',
      'Tart': 'Tarta',
      'tart': 'tarta',
      'Tarts': 'Tartas',
      'tarts': 'tartas',
      'Pudding': 'Pudín',
      'pudding': 'pudín',
      'Mousse': 'Mousse',
      'mousse': 'mousse',
      'Pancakes': 'Panqueques',
      'pancakes': 'panqueques',
      'Brownies': 'Brownies',
      'brownies': 'brownies',
      
      // Conectores
      'and': 'y',
      'with': 'con',
      'of': 'de',
      'the': 'el',
      'a': 'un',
      'in': 'en',
      
      // Recetas completas comunes
      'Apple Pie': 'Tarta de Manzana',
      'Chocolate Cake': 'Torta de Chocolate',
      'Chicken Curry': 'Pollo al Curry',
      'Spaghetti Bolognese': 'Espaguetis a la Boloñesa',
      'Caesar Salad': 'Ensalada César',
      'Beef Stew': 'Estofado de Carne',
      'Tiramisu': 'Tiramisú',
      'Lasagna': 'Lasaña',
    };
  }

  async translate(text, from = 'en', to = 'es') {
    if (!text || text.trim() === '') return text;

    // 1. Verificar traducciones predefinidas
    if (this.commonTranslations[text]) {
      return this.commonTranslations[text];
    }

    // 2. Verificar caché
    const cacheKey = `${from}-${to}-${text}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    // 3. Traducir con API local SOLAMENTE
    try {
      const translated = await this.translateWithAPI(text, from, to);
      this.cache.set(cacheKey, translated);
      return translated;
    } catch (error) {
        console.warn(`Translation failed for "${text}":`, error.message);
        return text;
    }
  }

  async translateWithAPI(text, from = 'en', to = 'es') {
    try {
      const response = await fetch(this.localApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          q: text,
          source: from,
          target: to,
          format: 'text',
        }),
      });

      if (!response.ok) {
        throw new Error(`Error de API (${response.status})`);
      }

      const data = await response.json();
      return data?.translatedText || text;

    } catch (error) {
      console.warn(`Error al conectar con ${this.localApiUrl}:`, error.message);
      throw error;
    }
  }

  async translateBatch(texts, from = 'en', to = 'es') {
    const promises = texts.map(text => this.translate(text, from, to));
    return await Promise.all(promises);
  }

  async translateRecipe(recipe) {
    try {
      // Traducir campos principales
      const [translatedName, translatedCategory, translatedArea] =
        await Promise.all([
          this.translate(recipe.strMeal || recipe.name),
          this.translate(recipe.strCategory || recipe.category),
          this.translate(recipe.strArea || recipe.area || recipe.cuisine),
        ]);

      // Traducir instrucciones
      let translatedInstructions = recipe.strInstructions || recipe.instructions;
      if (translatedInstructions && translatedInstructions.length > 0) {
        translatedInstructions = await this.translate(translatedInstructions);
      }

      // Traducir ingredientes
      let translatedIngredients = recipe.ingredients || [];
      if (translatedIngredients.length > 0) {
        const ingredientNames = translatedIngredients.map(ing => ing.name);
        const translatedNames = await this.translateBatch(ingredientNames);

        translatedIngredients = translatedIngredients.map((ing, index) => ({
          ...ing,
          name: translatedNames[index],
          originalName: ing.name // Mantiene la referencia original (por ejemplo, imagen)
        }));
      }

      return {
        ...recipe,
        name: translatedName,
        strMeal: translatedName,
        category: translatedCategory,
        strCategory: translatedCategory,
        area: translatedArea,
        strArea: translatedArea,
        cuisine: translatedArea,
        instructions: translatedInstructions,
        strInstructions: translatedInstructions,
        ingredients: translatedIngredients,
      };
    } catch (error) {
      console.error('Error translating recipe:', error);
      return recipe;
    }
  }

  clearCache() {
    this.cache.clear();
  }
}

export const translationService = new TranslationService();