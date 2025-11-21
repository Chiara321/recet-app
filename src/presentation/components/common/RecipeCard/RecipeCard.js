// src/presentation/components/RecipeCard.js

import { Ionicons } from '@expo/vector-icons';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from './RecipeCard.styles';

export const RecipeCard = ({ recipe, onPress, onToggleFavorite }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image 
        source={{ uri: recipe.thumbnail }} 
        style={styles.image}
        resizeMode="cover"
      />
      <TouchableOpacity 
        style={styles.favoriteButton}
        onPress={(e) => {
          e.stopPropagation();
          onToggleFavorite(recipe);
        }}
      >
        <Ionicons 
          name={recipe.isFavorite ? "heart" : "heart-outline"} 
          size={24} 
          color={recipe.isFavorite ? "#FF0000" : "#FFF"} 
        />
      </TouchableOpacity>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={2}>{recipe.name}</Text>
        {recipe.category && (
          <Text style={styles.category}>{recipe.category}</Text>
        )}
        {recipe.ingredients && (
          <Text style={styles.ingredients}>
            Ingredientes: N° {recipe.ingredients.length}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};