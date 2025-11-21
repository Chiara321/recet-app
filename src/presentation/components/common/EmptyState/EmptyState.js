// src/presentation/components/EmptyState.js

import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';
import { theme } from '../../../styles/theme';
import { styles } from './EmptyState.styles';

export const EmptyState = ({ icon, message }) => {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={64} color={theme.colors.textLight} />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
};