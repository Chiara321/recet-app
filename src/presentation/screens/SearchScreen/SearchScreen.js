// src/presentation/screens/SearchScreen/SearchScreen.js

import { Montserrat_400Regular, Montserrat_500Medium, useFonts } from '@expo-google-fonts/montserrat';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Keyboard,
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { COLORS } from '../../../config/constants';
import { translationService } from '../../../services/TranslationService';
import { FavoriteButton } from '../../components/common/FavoriteButton/FavoriteButton';
import { ProfileButton } from '../../components/common/ProfileButton/ProfileButton';
import { styles } from './SearchScreen.styles';

const { width } = Dimensions.get('window');
const API_RANDOM = 'https://www.themealdb.com/api/json/v1/1/random.php';
const CARD_SIZE = 165;

// Definición de filtros con sus categorías de la API
const FILTERS = [
  { id: 'principales', label: 'Principales', apiCategory: null },
  { id: 'beef', label: 'Carne', apiCategory: 'Beef' },
  { id: 'chicken', label: 'Pollo', apiCategory: 'Chicken' },
  { id: 'pasta', label: 'Pasta', apiCategory: 'Pasta' },
  { id: 'pork', label: 'Cerdo', apiCategory: 'Pork' },
];

// Mapeo de categorías e ingredientes comunes ES → EN
const CATEGORY_MAP = {
  // Categorías
  'postre': 'Dessert',
  'postres': 'Dessert',
  'carne': 'Beef',
  'res': 'Beef',
  'pollo': 'Chicken',
  'cordero': 'Lamb',
  'varios': 'Miscellaneous',
  'pasta': 'Pasta',
  'cerdo': 'Pork',
  'puerco': 'Pork',
  'mariscos': 'Seafood',
  'pescado': 'Seafood',
  'acompañamiento': 'Side',
  'guarnicion': 'Side',
  'entrada': 'Starter',
  'entrante': 'Starter',
  'picada': 'Starter',
  'vegano': 'Vegan',
  'vegetariano': 'Vegetarian',
  'desayuno': 'Breakfast',
  'cabra': 'Goat',
};

const INGREDIENT_MAP = {
  // Ingredientes comunes
  'pollo': 'chicken',
  'carne': 'beef',
  'cerdo': 'pork',
  'pescado': 'fish',
  'salmon': 'salmon',
  'atun': 'tuna',
  'camarones': 'shrimp',
  'langostinos': 'prawns',
  'arroz': 'rice',
  'pasta': 'pasta',
  'fideos': 'pasta',
  'papa': 'potato',
  'papas': 'potato',
  'patata': 'potato',
  'tomate': 'tomato',
  'cebolla': 'onion',
  'ajo': 'garlic',
  'zanahoria': 'carrot',
  'queso': 'cheese',
  'huevo': 'egg',
  'huevos': 'eggs',
  'leche': 'milk',
  'mantequilla': 'butter',
  'aceite': 'oil',
  'harina': 'flour',
  'azucar': 'sugar',
  'sal': 'salt',
  'pimienta': 'pepper',
  'limon': 'lemon',
  'lima': 'lime',
  'chocolate': 'chocolate',
  'vainilla': 'vanilla',
  'canela': 'cinnamon',
};

// Función de traducción con timeout para evitar bloqueos
async function translateWithTimeout(text, timeout = 3000) {
  try {
    const result = await Promise.race([
      translationService.translate(text),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Translation timeout')), timeout)
      )
    ]);
    return result;
  } catch (error) {
    console.warn('Translation timeout or error:', text);
    return text;
  }
}

// Traducir de español a inglés para búsqueda
async function translateToEnglish(text, timeout = 3000) {
  try {
    const result = await Promise.race([
      translationService.translate(text, 'es', 'en'),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Translation timeout')), timeout)
      )
    ]);
    return result;
  } catch (error) {
    console.warn('Translation to English timeout or error:', text);
    return text;
  }
}

async function fetchOneRandomMeal() {
  const res = await fetch(API_RANDOM);
  const json = await res.json();
  return Array.isArray(json.meals) ? json.meals[0] : null;
}

async function fetchUniqueRandomMeals(desiredCount) {
  const map = new Map();
  let attempts = 0;
  const maxAttempts = desiredCount * 6;
  
  while (map.size < desiredCount && attempts < maxAttempts) {
    attempts++;
    try {
      const meal = await fetchOneRandomMeal();
      if (meal && meal.idMeal && !map.has(meal.idMeal)) {
        map.set(meal.idMeal, meal);
      }
    } catch (e) {
      console.warn('Error fetching random meal:', e);
    }
  }
  return Array.from(map.values());
}

// Traduce recetas en lotes
async function translateMeals(meals, updateCallback) {
  const translated = [];
  
  for (let i = 0; i < meals.length; i += 5) {
    const batch = meals.slice(i, i + 5);
    
    const batchTranslated = await Promise.all(
      batch.map(async (meal) => {
        try {
          const translatedName = await translateWithTimeout(meal.strMeal, 2000);
          return {
            ...meal,
            strMeal: translatedName,
            name: translatedName,
          };
        } catch (error) {
          return meal;
        }
      })
    );
    
    translated.push(...batchTranslated);
    
    if (updateCallback) {
      updateCallback([...translated]);
    }
    
    await new Promise(resolve => setTimeout(resolve, 150));
  }
  
  return translated;
}

async function fetchByCategory(category) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(category)}`
    );
    const json = await res.json();
    return json.meals || [];
  } catch (e) {
    console.error('Error fetching by category:', e);
    return [];
  }
}

// Buscar por ingrediente
async function fetchByIngredient(ingredient) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${encodeURIComponent(ingredient)}`
    );
    const json = await res.json();
    return json.meals || [];
  } catch (e) {
    console.error('Error fetching by ingredient:', e);
    return [];
  }
}

// Buscar por nombre
async function fetchByName(name) {
  try {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(name)}`
    );
    const json = await res.json();
    return json.meals || [];
  } catch (e) {
    console.error('Error fetching by name:', e);
    return [];
  }
}

export const SearchScreen = ({ navigation, route }) => {
  const [fontsLoaded] = useFonts({ Montserrat_500Medium, Montserrat_400Regular });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [categoryResults, setCategoryResults] = useState([]);
  const [filterResults, setFilterResults] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('principales');
  const [noResults, setNoResults] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [translating, setTranslating] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const category = route.params?.category;
      const catName = route.params?.categoryName;

      if (category) {
        setActiveCategory(category);
        setCategoryName(catName || category);
        loadCategoryRecipes(category);
        setSelectedFilter('principales');
      } else {
        setActiveCategory(null);
        setCategoryName('');
        loadInitialData();
      }
    }, [route.params?.category, route.params?.categoryName])
  );

  const loadInitialData = async () => {
    try {
      setInitialLoading(true);
      
      const [top, pop] = await Promise.all([
        fetchUniqueRandomMeals(10),
        fetchUniqueRandomMeals(16),
      ]);
      
      setTopRated(top);
      setPopular(pop);
      setInitialLoading(false);
      
      setTranslating(true);
      
      translateMeals(top, (translated) => {
        setTopRated(translated);
      });
      
      await translateMeals(pop, (translated) => {
        setPopular(translated);
      });
      
      setTranslating(false);
      
    } catch (e) {
      console.error('Error loading initial data:', e);
      setInitialLoading(false);
    }
  };

  const loadCategoryRecipes = async (category) => {
    setLoading(true);
    try {
      const results = await fetchByCategory(category);
      setCategoryResults(results);
      setNoResults(results.length === 0);
      setLoading(false);
      
      if (results.length > 0) {
        setTranslating(true);
        const translated = await translateMeals(results, (partial) => {
          setCategoryResults(partial);
        });
        setTranslating(false);
      }
    } catch (e) {
      console.error('Error loading category:', e);
      setNoResults(true);
      setLoading(false);
    }
  };

  const loadFilterRecipes = async (filterCategory) => {
    setLoading(true);
    try {
      const results = await fetchByCategory(filterCategory);
      setFilterResults(results);
      setNoResults(results.length === 0);
      setLoading(false);
      
      if (results.length > 0) {
        setTranslating(true);
        const translated = await translateMeals(results, (partial) => {
          setFilterResults(partial);
        });
        setTranslating(false);
      }
    } catch (e) {
      console.error('Error loading filter:', e);
      setNoResults(true);
      setLoading(false);
    }
  };

  // BÚSQUEDA INTELIGENTE: categoría, ingrediente o nombre
  const performSearch = useCallback(
    async (query) => {
      if (!query || query.trim().length === 0) {
        setSearchResults([]);
        setNoResults(false);
        return;
      }

      setLoading(true);
      setNoResults(false);

      try {
        const normalizedQuery = query.trim().toLowerCase();
        console.log('Búsqueda original (ES):', normalizedQuery);

        let results = [];

        // Verificar si es una categoría conocida
        if (CATEGORY_MAP[normalizedQuery]) {
          const categoryEN = CATEGORY_MAP[normalizedQuery];
          console.log('→ Buscando por CATEGORÍA:', categoryEN);
          results = await fetchByCategory(categoryEN);
        }
        
        // Si no hay resultados, verificar si es un ingrediente conocido
        if (results.length === 0 && INGREDIENT_MAP[normalizedQuery]) {
          const ingredientEN = INGREDIENT_MAP[normalizedQuery];
          console.log('→ Buscando por INGREDIENTE:', ingredientEN);
          results = await fetchByIngredient(ingredientEN);
        }

        // Si no hay resultados, traducir y buscar por nombre
        if (results.length === 0) {
          const queryInEnglish = await translateToEnglish(query.trim(), 2000);
          console.log('→ Buscando por NOMBRE:', queryInEnglish);
          results = await fetchByName(queryInEnglish);
        }

        // Si aún no hay resultados, intentar buscar por ingrediente traducido
        if (results.length === 0) {
          const queryInEnglish = await translateToEnglish(query.trim(), 2000);
          console.log('→ Intentando INGREDIENTE traducido:', queryInEnglish);
          results = await fetchByIngredient(queryInEnglish);
        }

        if (results && results.length > 0) {
          console.log(`✅ ${results.length} resultados encontrados`);
          setSearchResults(results);
          setNoResults(false);
          setLoading(false);
          
          setTranslating(true);
          await translateMeals(results, (partial) => {
            setSearchResults(partial);
          });
          setTranslating(false);
        } else {
          console.log('❌ Sin resultados');
          setSearchResults([]);
          setNoResults(true);
          setLoading(false);
        }
      } catch (e) {
        console.error('Error searching:', e);
        setSearchResults([]);
        setNoResults(true);
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (activeCategory) return;
    // Permitir búsqueda incluso con filtro activo

    const timeoutId = setTimeout(() => {
      if (searchQuery.length >= 3) {
        performSearch(searchQuery);
      } else if (searchQuery.length === 0) {
        setSearchResults([]);
        setNoResults(false);
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, performSearch, activeCategory]);

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId);
    setSearchQuery('');
    setSearchResults([]);
    
    const filter = FILTERS.find(f => f.id === filterId);
    
    if (filterId === 'principales' || !filter?.apiCategory) {
      setFilterResults([]);
      setNoResults(false);
    } else {
      loadFilterRecipes(filter.apiCategory);
    }
  };

  const navigateToDetail = (recipe) => {
    const recipeId = recipe.idMeal || recipe.id;
    if (recipeId) {
      navigation.navigate('RecipeDetail', { recipeId });
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchResults([]);
    setNoResults(false);
    Keyboard.dismiss();
  };

  const clearCategoryFilter = () => {
    setActiveCategory(null);
    setCategoryName('');
    setCategoryResults([]);
    setSelectedFilter('principales');
    navigation.setParams({ category: undefined, categoryName: undefined });
  };

  const onBackToHome = () => {
    clearSearch();
    clearCategoryFilter();
    setSelectedFilter('principales');
    setFilterResults([]);
    navigation.navigate('Home');
  };

  const renderTopItem = ({ item }) => {
    const img = item.strMealThumb || item.image || item.thumbnail;
    const name = item.strMeal || item.name || 'Cargando...';
    
    return (
      <View style={styles.topCardWrapper}>
        <TouchableOpacity
          style={styles.topCard}
          onPress={() => navigateToDetail(item)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: img }} style={styles.topCardImage} resizeMode="cover" />
          <View style={styles.heartTop}>
            <FavoriteButton recipe={item} size={20} color="#fff" />
          </View>
        </TouchableOpacity>
        <Text style={styles.topCardTitle} numberOfLines={2}>
          {name}
        </Text>
      </View>
    );
  };

  const renderGridItem = ({ item }) => {
    const img = item.strMealThumb || item.image || item.thumbnail;
    const name = item.strMeal || item.name || 'Cargando...';
    
    return (
      <View style={styles.gridItem}>
        <TouchableOpacity
          style={styles.gridImageWrapper}
          onPress={() => navigateToDetail(item)}
          activeOpacity={0.8}
        >
          <Image source={{ uri: img }} style={styles.gridImage} resizeMode="cover" />
          <View style={styles.heartGrid}>
            <FavoriteButton recipe={item} size={18} color="#fff" />
          </View>
        </TouchableOpacity>
        <Text style={styles.gridTitle} numberOfLines={2}>
          {name}
        </Text>
      </View>
    );
  };

  if (!fontsLoaded || initialLoading) {
    return (
      <View style={[styles.container, styles.centerLoading]}>
        <ActivityIndicator size="large" color={COLORS.primary || '#913127'} />
      </View>
    );
  }

  const isSearching = searchQuery.length >= 3;
  const isFilteringByCategory = activeCategory !== null;
  const isFilterActive = selectedFilter !== 'principales' && !isFilteringByCategory;
  
  let gridData = [];
  let showDefaultView = false;

  if (isFilteringByCategory) {
    gridData = categoryResults;
  } else if (isFilterActive) {
    gridData = filterResults;
  } else if (isSearching) {
    gridData = searchResults;
  } else {
    showDefaultView = true;
    gridData = popular;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={onBackToHome}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <ProfileButton size={40} />
      </View>

      {isFilteringByCategory && (
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>
            Categoría: {categoryName}
          </Text>
          <TouchableOpacity onPress={clearCategoryFilter}>
            <Ionicons name="close-circle" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color={COLORS.textLight || '#817F7F'} />
          <TextInput
            style={styles.searchInput}
            placeholder={
              isFilteringByCategory 
                ? `Buscar en ${categoryName}` 
                : "Buscar por nombre, categoría o ingrediente"
            }
            value={searchQuery}
            onChangeText={(text) => {
              setSearchQuery(text);
              // Si escribe algo y hay filtro activo, volver a "principales"
              if (text.length > 0 && selectedFilter !== 'principales' && !isFilteringByCategory) {
                setSelectedFilter('principales');
                setFilterResults([]);
              }
            }}
            placeholderTextColor={COLORS.textLight || '#817F7F'}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={() => performSearch(searchQuery)}
            editable={!isFilteringByCategory}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={clearSearch}>
              <Ionicons name="close-circle" size={20} color={COLORS.textLight || '#817F7F'} />
            </TouchableOpacity>
          )}
        </View>
        
        {searchQuery.length > 0 && searchQuery.length < 3 && !isFilteringByCategory && (
          <Text style={styles.searchHint}>
            Escribe al menos 3 letras para buscar
          </Text>
        )}
        
        {translating && (
          <Text style={styles.searchHint}>
            Traduciendo nombres...
          </Text>
        )}
      </View>

      {!isFilteringByCategory && (
        <View style={styles.filtersSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filtersScroll}
          >
            {FILTERS.map((filter) => {
              const selected = selectedFilter === filter.id;
              return (
                <TouchableOpacity
                  key={filter.id}
                  style={[styles.filterBtn, selected ? styles.filterBtnActive : styles.filterBtnInactive]}
                  onPress={() => handleFilterChange(filter.id)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.filterText, selected ? styles.filterTextActive : styles.filterTextInactive]}>
                    {filter.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {loading ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="large" color={COLORS.primary || '#913127'} />
          <Text style={styles.loadingText}>
            {isFilteringByCategory 
              ? 'Cargando categoría...' 
              : isFilterActive
              ? 'Cargando filtro...'
              : 'Buscando recetas...'
            }
          </Text>
        </View>
      ) : noResults ? (
        <View style={styles.emptyState}>
          <Ionicons name="search-outline" size={64} color="#ccc" />
          <Text style={styles.emptyText}>No se encontraron recetas</Text>
          <Text style={styles.emptySubtext}>
            {isFilteringByCategory 
              ? `No hay recetas en la categoría ${categoryName}`
              : isFilterActive
              ? `No hay recetas en este filtro`
              : 'Intenta con otro término de búsqueda'
            }
          </Text>
        </View>
      ) : showDefaultView ? (
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recetas mejor valoradas</Text>
          </View>

          <FlatList
            data={topRated}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.topListContainer}
            keyExtractor={(item) => (item.idMeal || item.id || Math.random()).toString()}
            renderItem={renderTopItem}
          />

          <View style={[styles.sectionHeader, { marginTop: 20 }]}>
            <Text style={styles.sectionTitle}>Recetas Populares</Text>
          </View>

          <FlatList
            data={popular}
            keyExtractor={(item) => (item.idMeal || item.id || Math.random()).toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.resultsList}
            renderItem={renderGridItem}
            scrollEnabled={false}
          />
        </ScrollView>
      ) : (
        <>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsCount}>
              {gridData.length} resultado{gridData.length !== 1 ? 's' : ''}
            </Text>
            {isFilterActive && (
              <Text style={styles.filterLabel}>
                Filtro: {FILTERS.find(f => f.id === selectedFilter)?.label}
              </Text>
            )}
          </View>
          <FlatList
            data={gridData}
            keyExtractor={(item) => (item.idMeal || item.id || Math.random()).toString()}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.resultsList}
            renderItem={renderGridItem}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
    </SafeAreaView>
  );
};