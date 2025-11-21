// src/presentation/components/IngredientItem.js

import { Ionicons } from '@expo/vector-icons';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './IngredientItem.styles';

export const IngredientItem = ({ ingredient, checked, onToggle }) => {
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={onToggle}
      activeOpacity={0.7}
    >
      <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
        {checked && <Ionicons name="checkmark" size={16} color="white" />}
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.name, checked && styles.nameChecked]}>
          {ingredient.name}
        </Text>
        {ingredient.measure && (
          <Text style={styles.measure}>{ingredient.measure}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};