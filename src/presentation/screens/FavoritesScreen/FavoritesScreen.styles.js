import { StyleSheet } from 'react-native';
import { commonStyles } from '../../styles/common.styles';
import { getGridItemWidth, theme } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    ...commonStyles.header,
  },
  backButton: {
    ...commonStyles.headerButton,
  },
  title: {
    ...commonStyles.headerTitle,
  },
  listContent: {
    ...commonStyles.gridContainer,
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
  placeholderText: {
    marginTop: theme.spacing.sm,
    ...theme.typography.small,
    color: '#999',
  },
  heartGrid: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    borderRadius: 15,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridTitle: {
    ...commonStyles.cardTitle,
  },
});