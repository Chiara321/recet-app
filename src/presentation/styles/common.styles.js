import { StyleSheet } from 'react-native';
import { theme } from './theme';

export const commonStyles = StyleSheet.create({
  // Header styles
  header: {
    paddingHorizontal: theme.layout.screenPadding,
    marginTop: 50,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    ...theme.typography.h3,
    color: theme.colors.text,
  },

  // Grid styles
  gridContainer: {
    paddingHorizontal: theme.layout.screenPadding,
    paddingBottom: theme.spacing.lg,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  gridItem: {
    alignItems: 'flex-start',
  },

  // Card styles
  cardImageWrapper: {
    width: '100%',
    height: theme.layout.cardSize,
    borderRadius: theme.layout.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  cardTitle: {
    marginTop: theme.spacing.sm,
    ...theme.typography.caption,
    color: theme.colors.text,
  },

  // Empty state
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.textLight,
    textAlign: 'center',
    marginTop: theme.spacing.md,
  },

  // Loading
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
});