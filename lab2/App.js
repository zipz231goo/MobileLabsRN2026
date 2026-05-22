import 'react-native-gesture-handler';

import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';

import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';

import MainScreen from './screens/MainScreen';
import DetailsScreen from './screens/DetailsScreen';
import ContactsScreen from './screens/ContactsScreen';
import SectionsScreen from './screens/SectionsScreen';

import CustomDrawer from './components/CustomDrawer';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();

function NewsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Main"
        component={MainScreen}
        options={{ title: 'Новини' }}
      />

      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Деталі новини' }}
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator

        drawerContent={(props) =>
          <CustomDrawer {...props} />
        }

        screenOptions={{

          headerStyle: {
            backgroundColor: '#2e7d32',
          },

          headerTintColor: '#fff',

          drawerActiveBackgroundColor: '#a5d6a7',

          drawerActiveTintColor: '#1b5e20',

          drawerInactiveTintColor: '#333',

          drawerLabelStyle: {
            fontSize: 18,
          },

        }}
      >
         <Drawer.Screen
          name="Новини"
          component={NewsStack}

          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="newspaper"
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Drawer.Screen
          name="Контакти"
          component={ContactsScreen}

          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="call"
                size={size}
                color={color}
              />
            ),
          }}
        />

        <Drawer.Screen
          name="Секції"
          component={SectionsScreen}

          options={{
            drawerIcon: ({ color, size }) => (
              <Ionicons
                name="list"
                size={size}
                color={color}
              />
            ),
          }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}