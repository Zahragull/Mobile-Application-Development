import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";

export default function SignupScreen({ navigation }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const styles = getGlobalStyles("light");

  const handleSignup = async () => {
    if (name && email && password) {
      const newUser = { name, email, sapId: "NEW-123", semester: "1st", gpa: "0.0", cgpa: "0.0" };
      // Store in AsyncStorage
      await AsyncStorage.setItem("user_session", JSON.stringify(newUser));
      navigation.replace("MainTabs");
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.centerContent}>
        <Text style={styles.heading}>Create Account</Text>
        <View style={styles.loginCard}>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput style={styles.input} placeholder="Gull..." onChangeText={setName} />
          
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput style={styles.input} placeholder="student@edu.pk" onChangeText={setEmail} />

          <Text style={styles.inputLabel}>Password</Text>
          <TextInput style={styles.input} placeholder="••••••••" secureTextEntry onChangeText={setPassword} />

          <TouchableOpacity style={styles.button} onPress={handleSignup}>
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}