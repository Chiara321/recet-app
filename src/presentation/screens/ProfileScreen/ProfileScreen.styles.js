import { StyleSheet } from 'react-native';
import { commonStyles } from '../../styles/common.styles';
import { getGridItemWidth, theme } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.layout.screenPadding,
    paddingTop: 10,
    marginTop: 40,
    marginBottom: 20,
  },
  backButton: {
    ...commonStyles.headerButton,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 10,
    marginBottom: 20,
  },
  avatarLarge: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E8D5D3',
    marginBottom: 16,
  },
  userName: {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginBottom: 4,
  },
  userLevel: {
    ...theme.typography.caption,
    color: theme.colors.textLight,
    marginBottom: 4,
  },
  followers: {
    ...theme.typography.caption,
    color: theme.colors.textLight,
  },
  tabContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 24,
  },
  tabTitle: {
    ...theme.typography.h3,
    color: theme.colors.primary,
    marginBottom: 4,
  },
  underline: {
    width: 100,
    height: 3,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },
  recipesSection: {
    flex: 1,
    paddingHorizontal: theme.layout.screenPadding,
  },
  emptyState: {
    ...commonStyles.emptyState,
    paddingTop: 80,
  },
  emptyText: {
    ...commonStyles.emptyText,
    lineHeight: 24,
  },
  recipesList: {
    paddingBottom: 100,
  },
  row: {
    ...commonStyles.gridRow,
  },
  gridItem: {
    ...commonStyles.gridItem,
    width: getGridItemWidth(),
  },
  gridImageWrapper: {
    ...commonStyles.cardImageWrapper,
  },
  gridImage: {
    ...commonStyles.cardImage,
  },
  placeholderImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  heartIcon: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridTitle: {
    ...commonStyles.cardTitle,
  },
  addButton: {
    position: 'absolute',
    right: 30,
    bottom: 80,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});