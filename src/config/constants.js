// src/config/constants.js
export const API_CONFIG = {
  BASE_URL: 'https://www.themealdb.com/api/json/v1/1',
  ENDPOINTS: {
    SEARCH: '/search.php',
    CATEGORIES: '/categories.php',
    FILTER_BY_CATEGORY: '/filter.php',
    MEAL_DETAIL: '/lookup.php',
    RANDOM: '/random.php'
  }
};

export const COLORS = {
  primary: '#913127',
  background: '#F5F5F5',
  white: '#FFFFFF',
  text: '#333333',
  textLight: '#666666',
  border: '#E0E0E0'
};

export const CATEGORIES = [
  { id: 'rapido', label: 'Rápido', color: COLORS.primary },
  { id: 'dulce', label: 'Dulce', color: COLORS.primary },
  { id: 'salado', label: 'Salado', color: COLORS.primary },
  { id: 'saludable', label: 'Saludable', color: COLORS.primary }
];