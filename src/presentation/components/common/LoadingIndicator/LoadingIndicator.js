// src/presentation/components/LoadingIndicator.js

import { ActivityIndicator, View } from 'react-native';
import { theme } from '../../../styles/theme';
import { styles } from './LoadingIndicator.styles';

export const LoadingIndicator = () => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
    </View>
  );
};