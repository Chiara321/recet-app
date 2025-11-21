// src/presentation/screens/ProfileScreen.js
import { Montserrat_400Regular, Montserrat_500Medium, useFonts } from '@expo-google-fonts/montserrat';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import profileImg from '../../../../assets/images/avatar.png';
import { COLORS } from '../../../config/constants';
import { styles } from './ProfileScreen.styles';

const { width } = Dimensions.get('window');
const CARD_SIZE = 165;

export const ProfileScreen = ({ navigation }) => {
  const [userRecipes, setUserRecipes] = useState([]);
  const [stats, setStats] = useState({
    recipes: 0,
    followers: 500
  });

  let [fontsLoaded] = useFonts({
    Montserrat_500Medium,
    Montserrat_400Regular,
  });

  useFocusEffect(
    React.useCallback(() => {
      loadUserRecipes();
    }, [])
  );

  const loadUserRecipes = () => {
    // Por ahora no hay recetas del usuario
    setUserRecipes([]); // Mantener vacío porque son recetas que el usuario sube
    setStats(prev => ({ ...prev, recipes: 0 }));
  };

  const handleAddRecipe = () => {
    Alert.alert(
      'Próximamente disponible',
      'Esta funcionalidad estará disponible en una próxima actualización.',
      [{ text: 'Entendido', style: 'default' }]
    );
  };

  const navigateToDetail = (recipe) => {
    const recipeId = recipe.id || recipe.idMeal;
    if (recipeId) {
      navigation.navigate('RecipeDetail', { recipeId });
    }
  };

  const renderRecipeItem = ({ item }) => {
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
            </View>
          )}
          
          <View style={styles.heartIcon}>
            <Ionicons name="heart" size={20} color="#fff" />
          </View>
        </TouchableOpacity>
        
        <Text style={styles.gridTitle} numberOfLines={2}>
          {name}
        </Text>
      </View>
    );
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Ionicons name="arrow-back" size={26} color={COLORS.text || '#000'} />
        </TouchableOpacity>
      </View>

      {/* Profile Info */}
      <View style={styles.profileSection}>
        <Image 
          source={profileImg} 
          style={styles.avatarLarge}
          resizeMode="cover"
        />
        <Text style={styles.userName}>Sofia</Text>
        <Text style={styles.userLevel}>Principiante</Text>
        <Text style={styles.followers}>{stats.followers} seguidores</Text>
      </View>

      {/* Tab Title */}
      <View style={styles.tabContainer}>
        <Text style={styles.tabTitle}>Mis recetas</Text>
        <View style={styles.underline} />
      </View>

      {/* Recipes Section */}
      <View style={styles.recipesSection}>
        {userRecipes.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="restaurant-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>
              Aún no subiste ninguna receta,{'\n'}animate y sube una
            </Text>
          </View>
        ) : (
          <FlatList
            data={userRecipes}
            numColumns={2}
            keyExtractor={(item, index) => 
              (item.idMeal || item.id || `recipe-${index}`).toString()
            }
            contentContainerStyle={styles.recipesList}
            columnWrapperStyle={styles.row}
            renderItem={renderRecipeItem}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>

      {/* Add Recipe Button */}
      <TouchableOpacity 
        style={styles.addButton}
        onPress={handleAddRecipe}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

