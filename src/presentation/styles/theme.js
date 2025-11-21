import { Dimensions } from 'react-native';
import { COLORS } from '../../config/constants';

const { width, height } = Dimensions.get('window');

export const theme = {
  colors: {
    primary: COLORS.primary || '#913127',
    background: COLORS.background || '#FFFFFF',
    text: COLORS.text || '#000000',
    textLight: COLORS.textLight || '#666666',
    white: COLORS.white || '#FFFFFF',
    border: COLORS.border || '#E0E0E0',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    h1: {
      fontSize: 28,
      fontFamily: 'Montserrat_500Medium',
    },
    h2: {
      fontSize: 22,
      fontFamily: 'Montserrat_500Medium',
    },
    h3: {
      fontSize: 20,
      fontFamily: 'Montserrat_500Medium',
    },
    body: {
      fontSize: 16,
      fontFamily: 'Montserrat_400Regular',
    },
    caption: {
      fontSize: 14,
      fontFamily: 'Montserrat_400Regular',
    },
    small: {
      fontSize: 12,
      fontFamily: 'Montserrat_400Regular',
    },
  },
  layout: {
    screenPadding: 20,
    cardSize: 165,
    borderRadius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 20,
      round: 30,
    }
  },
  dimensions: {
    width,
    height,
  }
};

export const getGridItemWidth = (columns = 2, spacing = theme.spacing.md) => {
  const totalSpacing = (columns - 1) * spacing + theme.layout.screenPadding * 2;
  return (width - totalSpacing) / columns;
};