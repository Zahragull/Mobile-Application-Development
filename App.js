import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons'; 
import { AppProvider } from 'app/context/AppContext.js';
import { Colors } from 'app/Styles/GlobalStyles.js';

// Screens
import HomeScreen from 'app/screens/HomeScreen.js';
import SubjectsScreen from 'app/screens/SubjectsScreen.js';
import AskScreen from 'app/screens/AsksScreen.js';
import LoginScreen from 'app/screens/LoginScreen.js';
import SettingsScreen from 'app/screens/SettingsScreen.js';
import EditProfileScreen from './app/screens/EditProfileScreen'; 

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: "#A3AED0",
        tabBarShowLabel: true,
        tabBarStyle: {
          position: 'absolute',
          bottom: 25,
          left: 20,
          right: 20,
          height: 70,
          borderRadius: 25,
          backgroundColor: '#FFFFFF',
          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 10,
          borderTopWidth: 0, 
        },
        tabBarIcon: ({ focused, color }) => {
          let iconName;
          if (route.name === 'Home') iconName = focused ? 'grid' : 'grid-outline';
          else if (route.name === 'Subjects') iconName = focused ? 'book' : 'book-outline';
          else if (route.name === 'Ask') iconName = focused ? 'chatbubble-ellipses' : 'chatbubble-ellipses-outline';

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Subjects" component={SubjectsScreen} />
      <Tab.Screen name="Ask" component={AskScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        {/* Main Stack Navigator */}
        <Stack.Navigator 
          initialRouteName="Login" 
          screenOptions={{ headerShown: false }}
        >
          {/* Auth Flow */}
          <Stack.Screen name="Login" component={LoginScreen} />
          
          {/* Main App Flow */}
          <Stack.Screen name="MainTabs" component={MainTabs} />
          
          {/* Top-level Screens (Accessible from Home or Tabs) */}
          <Stack.Screen name="Settings" component={SettingsScreen} />
          
          <Stack.Screen 
            name="EditProfile" 
            component={EditProfileScreen} 
            options={{ 
                headerShown: false, // Set to true if you want the default back bar
                title: 'Edit Profile' 
            }} 
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}