// presentation/components/FavoriteButton.js

import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { TouchableOpacity } from "react-native";
import { dependencies } from "../../../../utils/DependencyInjection";
import { styles } from './FavoriteButton.styles';

export const FavoriteButton = ({ recipe, size = 22, color = "#fff" }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [recipe]);

  const checkFavoriteStatus = () => {
    try {
      const recipeId = recipe.id || recipe.idMeal;
      if (!recipeId) {
        setIsFavorite(false);
        return;
      }

      const favs = dependencies.manageFavorites.getFavorites();
      const exists = favs.some(fav => {
        const favId = fav.id || fav.idMeal;
        return favId === recipeId;
      });
      
      setIsFavorite(exists);
    } catch (e) {
      console.error('Error verificando favorito:', e);
      setIsFavorite(false);
    }
  };

  const toggleFavorite = () => {
    try {
      const result = dependencies.manageFavorites.toggleFavorite(recipe);
      setIsFavorite(result);
    } catch (e) {
      console.error('Error en toggle favorito:', e);
    }
  };

  return (
    <TouchableOpacity style={styles.heartBtn} onPress={toggleFavorite}>
      <Ionicons
        name={isFavorite ? "heart" : "heart-outline"}
        size={size}
        color={isFavorite ? "#ffffffff" : color}
      />
    </TouchableOpacity>
  );
};
