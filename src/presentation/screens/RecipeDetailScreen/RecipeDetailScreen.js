// src/presentation/screens/RecipeDetailScreen/RecipeDetailScreen.js

import { Montserrat_400Regular, Montserrat_500Medium, useFonts } from '@expo-google-fonts/montserrat';
import { Ionicons } from '@expo/vector-icons';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { translationService } from '../../../services/TranslationService';
import { FavoriteButton } from '../../components/common/FavoriteButton/FavoriteButton';
import { ProfileButton } from '../../components/common/ProfileButton/ProfileButton';
import { styles } from './RecipeDetailScreen.styles';

// URL base para las imágenes de ingredientes de TheMealDB
const INGREDIENT_IMAGE_BASE = 'https://www.themealdb.com/images/ingredients';

export const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);

  let [fontsLoaded] = useFonts({
    Montserrat_500Medium,
    Montserrat_400Regular,
  });

  const loadRecipeDetail = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${recipeId}`
      );
      const data = await response.json();

      if (data.meals && data.meals[0]) {
        const meal = data.meals[0];

        // Extraer ingredientes con sus medidas
        const ingredientsList = [];
        for (let i = 1; i <= 20; i++) {
          const ingredient = meal[`strIngredient${i}`];
          const measure = meal[`strMeasure${i}`];

          if (ingredient && ingredient.trim()) {
            ingredientsList.push({
              name: ingredient.trim(),
              measure: measure ? measure.trim() : '',
              checked: false,
              image: `${INGREDIENT_IMAGE_BASE}/${ingredient.trim().replace(/ /g, '%20')}-Small.png`,
            });
          }
        }

        const recipeData = {
          id: meal.idMeal,
          name: meal.strMeal,
          image: meal.strMealThumb,
          category: meal.strCategory,
          area: meal.strArea,
          instructions: meal.strInstructions,
          ingredients: ingredientsList,
        };

        // ✅ Traducir receta completa
        const translatedRecipe = await translationService.translateRecipe(recipeData);

        // Mantener imágenes originales
        if (translatedRecipe.ingredients) {
          translatedRecipe.ingredients = translatedRecipe.ingredients.map((ing) => ({
            ...ing,
            image: `${INGREDIENT_IMAGE_BASE}/${(ing.originalName || ing.name).replace(/ /g, '%20')}-Small.png`,
          }));
        }

        setRecipe(translatedRecipe);
        setIngredients(translatedRecipe.ingredients);
      }
    } catch (_e) {
      console.error('Error loading recipe detail');
    } finally {
      setLoading(false);
    }
  }, [recipeId]);

  useEffect(() => {
    loadRecipeDetail();
  }, [loadRecipeDetail]);

  const toggleIngredient = (index) => {
    setIngredients((prev) =>
      prev.map((ing, i) =>
        i === index ? { ...ing, checked: !ing.checked } : ing
      )
    );
  };

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#913127" />
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.errorContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#999" />
        <Text style={styles.errorText}>No se pudo cargar la receta</Text>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backBtnText}>Volver</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con imagen */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: recipe.image }}
            style={styles.image}
            resizeMode="cover"
          />

          {/* Botones superpuestos */}
          <View style={styles.headerButtons}>
            <TouchableOpacity
              style={styles.headerButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="#000" />
            </TouchableOpacity>

            <View style={styles.headerButton}>
              <ProfileButton size={40} />
            </View>
          </View>
        </View>

        {/* Tarjeta de contenido */}
        <View style={styles.contentCard}>
          {/* Título y favorito */}
          <View style={styles.titleRow}>
            <Text style={styles.recipeName} numberOfLines={3}>
              {recipe.name}
            </Text>
            <View style={styles.favoriteButtonContainer}>
              <FavoriteButton recipe={recipe} size={24} color="#fff" />
            </View>
          </View>

          {/* Ingredientes */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Ingredientes</Text>
            {ingredients.map((ingredient, index) => (
              <TouchableOpacity
                key={index}
                style={styles.ingredientRow}
                onPress={() => toggleIngredient(index)}
                activeOpacity={0.7}
              >
                <View
                  style={[
                    styles.checkbox,
                    ingredient.checked && styles.checkboxChecked,
                  ]}
                >
                  {ingredient.checked && (
                    <Ionicons name="checkmark" size={16} color="#fff" />
                  )}
                </View>

                <Image
                  source={{ uri: ingredient.image }}
                  style={styles.ingredientImage}
                  resizeMode="contain"
                />

                <View style={styles.ingredientTextContainer}>
                  <Text
                    style={[
                      styles.ingredientName,
                      ingredient.checked && styles.ingredientNameChecked,
                    ]}
                  >
                    {ingredient.name}
                  </Text>
                  {ingredient.measure && (
                    <Text style={styles.ingredientMeasure}>
                      {ingredient.measure}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Preparación */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preparación</Text>
            <Text style={styles.instructions}>{recipe.instructions}</Text>
          </View>

          {/* Info adicional */}
          {recipe.category && (
            <View style={styles.infoRow}>
              <Ionicons name="restaurant" size={20} color="#fff" />
              <Text style={styles.infoText}>Categoría: {recipe.category}</Text>
            </View>
          )}

          {recipe.area && (
            <View style={styles.infoRow}>
              <Ionicons name="location" size={20} color="#fff" />
              <Text style={styles.infoText}>Origen: {recipe.area}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

