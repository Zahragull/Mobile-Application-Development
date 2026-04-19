import React, { useContext } from 'react';
import { View, Text, Switch, TouchableOpacity, ScrollView, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

// FIXED: Using AppContext which you have in your app
import { AppContext } from '../context/AppContext.js'; 
import { getGlobalStyles, Colors } from 'app/Styles/GlobalStyles.js';

const SettingsScreen = ({ navigation }) => {
  // FIXED: Using setTheme from your actual context
  const { theme, setTheme } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light");
  const isDark = theme === 'dark';

  // FIXED: Logic to toggle theme using setTheme
  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    setTheme(newTheme);
  };

  // --- RESET DATA LOGIC ---
  const handleResetData = () => {
    Alert.alert(
      "Reset All Data?",
      "This will clear all your saved student data. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset", 
          style: "destructive", 
          onPress: async () => {
            try {
              const keys = await AsyncStorage.getAllKeys();
              // Keep the theme preference so the app doesn't reset look
              const keysToRemove = keys.filter(key => key !== 'user-theme');
              await AsyncStorage.multiRemove(keysToRemove);
              Alert.alert("Success", "All student data has been cleared.");
            } catch (e) {
              console.error("Failed to clear data", e);
            }
          } 
        }
      ]
    );
  };

  // --- LOGOUT LOGIC ---
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to exit?", [
      { text: "No", style: "cancel" },
      { text: "Yes", onPress: () => navigation.replace('Login') }
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollPadding}>
        
        {/* Header */}
        <View style={styles.headerSection}>
          <Text style={styles.heading}>Settings</Text>
          <Text style={styles.subText}>Manage your app preferences</Text>
        </View>

        {/* Theme Section */}
        <Text style={styles.sectionTitle}>Appearance</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons 
                name={isDark ? "moon" : "sunny"} 
                size={22} 
                color={Colors.primary} 
                style={{ marginRight: 15 }} 
              />
              <Text style={styles.menuItemText}>Dark Mode</Text>
            </View>
            <Switch
              trackColor={{ false: "#D1D5DB", true: Colors.primary }}
              thumbColor={isDark ? Colors.white : "#f4f3f4"}
              onValueChange={toggleTheme}
              value={isDark}
            />
          </View>
        </View>

        {/* Account & Data Section */}
        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Data Management</Text>
        
        <TouchableOpacity style={styles.card} onPress={handleResetData}>
          <View style={styles.row}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name="refresh-circle-outline" size={24} color={Colors.orange} style={{ marginRight: 15 }} />
              <Text style={styles.menuItemText}>Reset All Data</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={Colors.gray} />
          </View>
        </TouchableOpacity>

        {/* Logout Section */}
        <TouchableOpacity 
          style={[styles.card, { borderColor: Colors.danger, marginTop: 30, borderStyle: 'dashed' }]} 
          onPress={handleLogout}
        >
          <View style={[styles.row, { justifyContent: 'center' }]}>
            <Ionicons name="log-out-outline" size={22} color={Colors.danger} style={{ marginRight: 10 }} />
            <Text style={[styles.menuItemText, { color: Colors.danger, marginLeft: 0 }]}>
              Logout Account
            </Text>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default SettingsScreen;