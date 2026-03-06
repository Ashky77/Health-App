import React from 'react';
import { View, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, { Layout } from 'react-native-reanimated';
import { COLORS } from '../theme/theme';

// Import your screens (we will create the remaining ones next)
import DashboardScreen from '../Screens/DashboardScreen';
import SocialScreen from '../Screens/SocialScreen';
import ReelsScreen from '../Screens/ReelsScreen';
import ClinicScreen from '../Screens/ClinicScreen';

// Temporary placeholders until you create the actual files for them
const PlaceholderScreen = () => <View style={{flex: 1, backgroundColor: COLORS.background}} />

const Tab = createBottomTabNavigator();

const CustomTabBar = ({ state, descriptors, navigation }) => {
  return (
    <View style={styles.navWrapper}>
      <View style={styles.navBar}>
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const iconName = route.name === 'Home' ? 'home' : route.name === 'Social' ? 'map' : route.name === 'Reels' ? 'play-circle' : 'activity';

          const onPress = () => {
            Haptics.selectionAsync();
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          return (
            <TouchableOpacity key={route.key} style={styles.navItem} onPress={onPress}>
              <Feather name={iconName} size={24} color={isFocused ? COLORS.primary : COLORS.textMuted} />
              {isFocused && <Animated.View layout={Layout.springify()} style={styles.navIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

export default function BottomTabNavigator() {
  return (
    <Tab.Navigator tabBar={props => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="Social" component={SocialScreen} /> 
      <Tab.Screen name="Reels" component={ReelsScreen} />
      <Tab.Screen name="Clinic" component={ClinicScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  navWrapper: { position: 'absolute', bottom: Platform.OS === 'ios' ? 30 : 20, width: '100%', alignItems: 'center' },
  navBar: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'rgba(24, 24, 27, 0.95)', width: '85%', paddingVertical: 16, paddingHorizontal: 24, borderRadius: 100, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  navItem: { alignItems: 'center', justifyContent: 'center', width: 50, height: 40 },
  navIndicator: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.primary, position: 'absolute', bottom: -8 }
});