// src/presentation/components/CategoryButton.js
import { Text, TouchableOpacity } from 'react-native';
import { styles } from './CategoryButton.styles';

export const CategoryButton = ({ category, isSelected, onPress }) => {
  return (
    <TouchableOpacity 
      style={[
        styles.button, 
        isSelected && styles.buttonSelected
      ]}
      onPress={onPress}
    >
      <Text style={[
        styles.text,
        isSelected && styles.textSelected
      ]}>
        {category.label}
      </Text>
    </TouchableOpacity>
  );
};