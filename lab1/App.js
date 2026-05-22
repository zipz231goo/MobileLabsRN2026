import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { View, Text, Image, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeScreen from './screens/HomeScreen';
import GalleryScreen from './screens/GalleryScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createMaterialTopTabNavigator();

function CustomHeader() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 10 }]}> 
      <Image
        source={{ uri: 'https://ztu.edu.ua/img/logo/university-colored.png' }}
        style={styles.logo}
      />
      <Text style={styles.headerText}>lab 1</Text>
    </View>
  );
}

function CustomFooter() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[
      styles.footer, 
      { paddingBottom: insets.bottom > 0 ? insets.bottom : 10 } 
    ]}>
      <Text>Гірук О.О. ЗІПЗ-23-1</Text>
    </View>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <View style={{ flex: 1 }}>

          <CustomHeader />

          {/* NAVIGATION */}
          <Tab.Navigator
            screenOptions={({ route }) => ({
              tabBarIcon: ({ color }) => {
                let iconName;
                if (route.name === 'Новини') iconName = 'article';
                else if (route.name === 'Галерея') iconName = 'photo';
                else if (route.name === 'Профіль') iconName = 'person';
                return <MaterialIcons name={iconName} size={20} color={color} />;
              },
              tabBarStyle: { backgroundColor: '#ddd' },
            })}
          >
            <Tab.Screen name="Новини" component={HomeScreen} />
            <Tab.Screen name="Галерея" component={GalleryScreen} />
            <Tab.Screen name="Профіль" component={ProfileScreen} />
          </Tab.Navigator>

          <CustomFooter />

        </View>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10, // Відступ знизу хедера
    backgroundColor: '#ccc',
  },
  logo: {
    width: 150,
    height: 40,
    marginRight: 10,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  footer: {
    padding: 10,
    backgroundColor: '#eee',
    alignItems: 'center',
  },
});