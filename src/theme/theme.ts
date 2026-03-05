import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2D7A5E',
    secondary: '#6BB8A0',
    tertiary: '#E8F4F0',
    error: '#C73E52',
    success: '#4CAF50',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    onBackground: '#1F1F1F',
    onSurface: '#333333',
    outline: '#CCCCCC',
    inverseOnSurface: '#F5F5F5',
    inverseSurface: '#1F1F1F',
    inversePrimary: '#A0DFCF',
  },
};

export const colors = theme.colors;
