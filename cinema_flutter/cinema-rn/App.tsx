// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import CatalogScreen from './screens/CatalogScreen';
import EventsScreen from './screens/EventsScreen';
import AdminCatalogScreen from './screens/AdminCatalogScreen';
import AdminEventsScreen from './screens/AdminEventsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ tabBarActiveTintColor: '#e91e63' }}>
        <Tab.Screen 
          name="Cartelera" 
          component={CatalogScreen} 
          options={{ tabBarIcon: ({color}) => <MaterialCommunityIcons name="movie-roll" size={24} color={color}/> }}
        />
        <Tab.Screen 
          name="Eventos" 
          component={EventsScreen} 
          options={{ tabBarIcon: ({color}) => <MaterialCommunityIcons name="history" size={24} color={color}/> }}
        />
        <Tab.Screen 
          name="Admin Catálogo" 
          component={AdminCatalogScreen} 
          options={{ tabBarIcon: ({color}) => <MaterialCommunityIcons name="database-edit" size={24} color={color}/> }}
        />
        <Tab.Screen 
          name="Admin Eventos" 
          component={AdminEventsScreen} 
          options={{ tabBarIcon: ({color}) => <MaterialCommunityIcons name="shield-account" size={24} color={color}/> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}