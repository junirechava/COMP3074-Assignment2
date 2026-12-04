import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';

import MainScreen from './screens/MainScreen';
import AboutScreen from './screens/AboutScreen';

const Drawer = createDrawerNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator initialRouteName="Pay Calculator">

          <Drawer.Screen
            name="Pay Calculator"
            component={MainScreen}
          />

          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />

        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}