// src/presentation/screens/FavoritesScreen.js

import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { dependencies } from '../../../utils/DependencyInjection';
import { EmptyState } from '../../components/common/EmptyState/EmptyState';
import { FavoriteButton } from '../../components/common/FavoriteButton/FavoriteButton';
import { ProfileButton } from '../../components/common/ProfileButton/ProfileButton';
import { styles } from './FavoritesScreen.styles';

export const FavoritesScreen = ({ navigation }) => {
  const [favorites, setFavorites] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = () => {
    try {
      const favs = dependencies.manageFavorites.getFavorites();
      setFavorites(favs || []);
    } catch (e) {
      console.error('Error cargando favoritos:', e);
      setFavorites([]);
    }
  };

  const navigateToDetail = (recipe) => {
    const recipeId = recipe.id || recipe.idMeal;
    if (recipeId) {
      navigation.navigate('RecipeDetail', { recipeId });
    }
  };

  const renderFavoriteItem = ({ item }) => {
    const imageUrl = item.strMealThumb || item.image || item.thumbnail;
    const name = item.strMeal || item.name || 'Sin nombre';

    return (
      <View style={styles.gridItem}>
        <TouchableOpacity
          style={styles.gridImageWrapper}
          onPress={() => navigateToDetail(item)}
          activeOpacity={0.85}
        >
          {imageUrl ? (
            <Image
              source={{ uri: imageUrl }}
              style={styles.gridImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.placeholderImage}>
              <Ionicons name="image-outline" size={40} color="#ccc" />
              <Text style={styles.placeholderText}>Sin imagen</Text>
            </View>
          )}
          
          <View style={styles.heartGrid}>
            <FavoriteButton recipe={item} size={18} color="#913127" />
          </View>
        </TouchableOpacity>
        
        <Text style={styles.gridTitle} numberOfLines={2}>
          {name}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Mis favoritos</Text>
        <ProfileButton size={40} />
      </View>

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          message="Aún no tienes recetas favoritas"
        />
      ) : (
        <FlatList
          data={favorites}
          numColumns={2}
          keyExtractor={(item, index) => 
            (item.idMeal || item.id || `fav-${index}`).toString()
          }
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.row}
          renderItem={renderFavoriteItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};