import React from 'react';
import { StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import BottomTabNavigator from './src/navigation/BottomTabNavigator';
import { COLORS } from './src/theme/theme';

export default function App() {
  return (
    <NavigationContainer theme={{ colors: { background: COLORS.background } }}>
      <StatusBar barStyle="light-content" />
      <BottomTabNavigator />
    </NavigationContainer>
  );
}