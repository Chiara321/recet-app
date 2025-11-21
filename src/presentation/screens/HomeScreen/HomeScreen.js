// src/presentation/screens/HomeScreen/HomeScreen.js

import { Montserrat_400Regular, Montserrat_500Medium, useFonts } from "@expo-google-fonts/montserrat";
import { Ionicons } from "@expo/vector-icons";
import * as SplashScreen from "expo-splash-screen";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import catCarne from "../../../../assets/images/categorias/carnePic.jpg";
import catDelMar from "../../../../assets/images/categorias/delMarPic.jpg";
import catPostres from "../../../../assets/images/categorias/postresPic.jpg";
import catSaludable from "../../../../assets/images/categorias/saludablePic.jpg";
import { translationService } from '../../../services/TranslationService';
import { FavoriteButton } from "../../components/common/FavoriteButton/FavoriteButton";
import { ProfileButton } from "../../components/common/ProfileButton/ProfileButton";
import { styles } from './HomeScreen.styles';

const { width } = Dimensions.get("window");

export const HomeScreen = ({ navigation }) => {
  const [recipes, setRecipes] = useState([]);
  const [infiniteRecipes, setInfiniteRecipes] = useState([]); // ✅ Tipado implícito
  const flatListRef = useRef(null);

  const [fontsLoaded] = useFonts({
    Montserrat_500Medium,
    Montserrat_400Regular,
  });

  // ✅ Memorizar la función
  const loadRandomRecipes = useCallback(async () => {
    try {
      const promises = Array(10).fill(null).map(() =>
        fetch("https://www.themealdb.com/api/json/v1/1/random.php").then(res => res.json())
      );

      const results = await Promise.all(promises);
      const meals = results.map(data => data.meals[0]).filter(Boolean);

      const formattedMeals = meals.map(meal => ({
        id: meal.idMeal,
        name: meal.strMeal,
        image: meal.strMealThumb,
        cuisine: meal.strArea,
        category: meal.strCategory,
        ingredients: getIngredientsList(meal),
      }));

      const translatedMeals = await Promise.all(
        formattedMeals.map(async (meal) => {
          const [translatedName, translatedCategory, translatedCuisine] = await Promise.all([
            translationService.translate(meal.name),
            translationService.translate(meal.category),
            translationService.translate(meal.cuisine),
          ]);

          return {
            ...meal,
            name: translatedName,
            category: translatedCategory,
            cuisine: translatedCuisine,
          };
        })
      );

      setRecipes(translatedMeals);
      setInfiniteRecipes([...translatedMeals, ...translatedMeals, ...translatedMeals]);
    } catch (error) {
      console.error("Error loading recipes:", error);
    }
  }, []); // ✅ sin dependencias variables

  const getIngredientsList = (meal) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      if (ingredient && ingredient.trim()) ingredients.push(ingredient);
    }
    return ingredients;
  };

  useEffect(() => {
    loadRandomRecipes();
  }, [loadRandomRecipes]); // ✅ dependencias corregidas

  useEffect(() => {
    if (infiniteRecipes.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: recipes.length,
          animated: false,
        });
      }, 100);
    }
  }, [infiniteRecipes, recipes.length]); // ✅ dependencias corregidas

  if (!fontsLoaded) {
    SplashScreen.preventAutoHideAsync();
    return null;
  }

  const categories = [
    { id: 1, name: "Saludable", image: catSaludable, apiCategory: "Vegetarian" },
    { id: 2, name: "Postre", image: catPostres, apiCategory: "Dessert" },
    { id: 3, name: "Carne", image: catCarne, apiCategory: "Beef" },
    { id: 4, name: "Del mar", image: catDelMar, apiCategory: "Seafood" },
  ];

  const handleCategoryPress = (category) => {
    navigation.navigate('Search', { 
      category: category.apiCategory,
      categoryName: category.name,
    });
  };

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const itemWidth = width * 0.6 + 16;
    const currentIndex = Math.round(scrollPosition / itemWidth);

    if (currentIndex >= recipes.length * 2 - 1) {
      flatListRef.current?.scrollToIndex({ index: recipes.length, animated: false });
    } else if (currentIndex <= 0) {
      flatListRef.current?.scrollToIndex({ index: recipes.length, animated: false });
    }
  };

  const navigateToDetail = (recipe) => {
    const recipeId = recipe.id || recipe.idMeal;
    if (recipeId) navigation.navigate('RecipeDetail', { recipeId });
  };

  const renderRecipe = ({ item }) => (
    <TouchableOpacity
      style={styles.cardWrapper}
      onPress={() => navigateToDetail(item)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: item.image }} style={styles.recipeImg} />
      <View style={styles.card}>
        <View style={styles.cardContent}>
          <View style={styles.titleRow}>
            <Text style={styles.recipeName} numberOfLines={2}>
              {item.name}
            </Text>
            <FavoriteButton recipe={item} size={24} color="#fff" />
          </View>
          <Text style={styles.recipeCategory}>{item.cuisine || "General"}</Text>
          {item.ingredients && (
            <Text style={styles.recipeIngredients}>
              Ingredientes: {item.ingredients.length}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { paddingBottom: 20 }]}>
      <View style={styles.header}>
        <Ionicons name="notifications-outline" size={28} color="black" />
        <ProfileButton size={40} />
      </View>

      <Text style={styles.title}>Hola!</Text>
      <Text style={styles.subtitle}>Qué vamos a cocinar hoy?</Text>

      <TouchableOpacity
        style={styles.searchContainer}
        onPress={() => navigation.navigate('Search')}
      >
        <Ionicons name="search" size={20} color="#817F7F" />
        <Text style={styles.searchPlaceholder}>Buscar recetas</Text>
      </TouchableOpacity>

      <Text style={styles.categoriesTitle}>Categorías</Text>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginVertical: 10 }}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.categoryItem}
            onPress={() => handleCategoryPress(item)}
          >
            <Image source={item.image} style={styles.categoryImg} />
            <Text style={styles.categoryText}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />

      {infiniteRecipes.length > 0 && (
        <FlatList
          ref={flatListRef}
          data={infiniteRecipes}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ 
            paddingTop: 80, 
            paddingBottom: 80, 
            paddingHorizontal: (width - (width * 0.6)) / 2 - 16,
          }}
          style={{ marginTop: -50 }}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          snapToInterval={width * 0.6 + 16}
          decelerationRate="fast"
          getItemLayout={(data, index) => ({
            length: width * 0.6 + 16,
            offset: (width * 0.6 + 16) * index,
            index,
          })}
          renderItem={renderRecipe}
        />
      )}
    </View>
  );
};
