import { StyleSheet } from 'react-native';
import { theme } from '../../../styles/theme';

export const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: 4,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: theme.colors.border,
    marginRight: theme.spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: 15,
    color: theme.colors.text,
    fontWeight: '500',
  },
  nameChecked: {
    textDecorationLine: 'line-through',
    color: theme.colors.textLight,
  },
  measure: {
    fontSize: 13,
    color: theme.colors.textLight,
    marginTop: 2,
  },
});