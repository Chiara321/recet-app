// src/presentation/screens/SearchScreen/SearchScreen.styles.js

import { StyleSheet } from 'react-native';
import { commonStyles } from '../../styles/common.styles';
import { getGridItemWidth, theme } from '../../styles/theme';

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: theme.colors.background 
  },
  centerLoading: { 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  header: {
    ...commonStyles.header,
  },
  categoryBadge: {
    marginHorizontal: theme.layout.screenPadding,
    marginBottom: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryBadgeText: {
    color: theme.colors.white,
    ...theme.typography.caption,
    flex: 1,
  },
  searchContainer: { 
    paddingHorizontal: theme.layout.screenPadding, 
    marginTop: theme.spacing.sm 
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F0EF',
    paddingVertical: 6, 
    paddingHorizontal: 10, 
    borderRadius: 12,
  },
  searchInput: { 
    flex: 1, 
    marginLeft: 8,
    fontSize: 16,
    color: '#000',
    fontFamily: 'Montserrat_400Regular',
  },
  searchHint: {
    fontSize: 12,
    color: '#817F7F',
    marginTop: 6,
    marginLeft: 4,
    fontFamily: 'Montserrat_400Regular',
  },
  filtersSection: { 
    marginTop: theme.spacing.md, 
    marginBottom: theme.spacing.xs 
  },
  filtersScroll: { 
    paddingLeft: theme.layout.screenPadding, 
    paddingRight: theme.spacing.sm 
  },
  filterBtn: {
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    borderRadius: 20,
    marginRight: theme.spacing.sm,
  },
  filterBtnActive: { 
    backgroundColor: theme.colors.primary 
  },
  filterBtnInactive: { 
    backgroundColor: '#F5F0EF' 
  },
  filterText: { 
    ...theme.typography.caption 
  },
  filterTextActive: { 
    color: theme.colors.white 
  },
  filterTextInactive: { 
    color: theme.colors.primary 
  },
  resultsHeader: {
    paddingHorizontal: theme.layout.screenPadding,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  resultsCount: {
    ...theme.typography.body,
    color: theme.colors.text,
  },
  filterLabel: {
    ...theme.typography.small,
    color: theme.colors.textLight,
    marginTop: 2,
  },
  sectionHeader: { 
    paddingHorizontal: theme.layout.screenPadding, 
    marginTop: theme.spacing.sm, 
    marginBottom: theme.spacing.xs 
  },
  sectionTitle: { 
    ...theme.typography.h3, 
    color: theme.colors.text 
  },
  topListContainer: { 
    paddingLeft: theme.layout.screenPadding, 
    paddingRight: theme.spacing.sm, 
    paddingBottom: theme.spacing.sm 
  },
  topCardWrapper: { 
    width: theme.layout.cardSize + 40, 
    marginRight: -12, 
    alignItems: 'flex-start' 
  },
  topCard: {
    width: theme.layout.cardSize,
    height: theme.layout.cardSize,
    borderRadius: theme.layout.borderRadius.md,
    overflow: 'hidden',
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  topCardImage: { 
    width: theme.layout.cardSize, 
    height: theme.layout.cardSize, 
    borderRadius: theme.layout.borderRadius.md 
  },
  heartTop: {
    position: 'absolute',
    top: theme.spacing.sm,
    right: theme.spacing.sm,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 15,
    padding: 4,
  },
  topCardTitle: {
    marginTop: theme.spacing.sm,
    width: theme.layout.cardSize,
    ...theme.typography.caption,
    color: theme.colors.text,
  },
  resultsList: { 
    ...commonStyles.gridContainer 
  },
  row: { 
    ...commonStyles.gridRow 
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
  heartGrid: { 
    position: 'absolute', 
    top: theme.spacing.sm, 
    right: theme.spacing.sm, 
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 15,
    padding: 4 
  },
  gridTitle: { 
    ...commonStyles.cardTitle 
  },
  loadingWrap: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    paddingTop: 60,
  },
  loadingText: {
    marginTop: theme.spacing.md,
    ...theme.typography.body,
    color: theme.colors.textLight,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: theme.spacing.xl,
  },
  emptyText: {
    ...theme.typography.h3,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  emptySubtext: {
    ...theme.typography.caption,
    color: theme.colors.textLight,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});