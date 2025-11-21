import { StyleSheet } from 'react-native';
import { getGridItemWidth, theme } from '../../../styles/theme';

export const styles = StyleSheet.create({
  card: {
    width: getGridItemWidth(),
    backgroundColor: theme.colors.white,
    borderRadius: theme.layout.borderRadius.xl,
    marginBottom: theme.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: '#f0f0f0',
  },
  favoriteButton: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: theme.spacing.sm,
  },
  name: {
    ...theme.typography.caption,
    fontWeight: '600',
    marginBottom: 4,
  },
  category: {
    ...theme.typography.small,
    color: theme.colors.textLight,
    marginBottom: 4,
  },
  ingredients: {
    ...theme.typography.small,
    color: theme.colors.textLight,
  },
});