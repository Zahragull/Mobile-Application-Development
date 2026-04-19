import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); 
  const { theme, setUser } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light"); 

  const handleLogin = () => {
    if (email === "zahra@student.edu" && password === "12345") {
      setUser({ name: "Zahra", sapId: "54321", semester: "6th", gpa: "3.8", cgpa: "3.7" });
      navigation.replace("MainTabs");
    } else {
      setError("Invalid Email or Password");
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"} 
      style={styles.container}
    >
      {/* Visual Decorators */}
      <View style={styles.loginTopCircle} />
      <View style={styles.loginBottomCircle} />

      <ScrollView contentContainerStyle={styles.centerContent} showsVerticalScrollIndicator={false}>
        
        {/* Branding Area */}
        <View style={styles.loginHeaderSection}>
          <View style={styles.brandTag}>
            <Text style={styles.brandTagText}>Academic Hub</Text>
          </View>
          <Text style={styles.heading}>Welcome Back</Text>
          <Text style={styles.subText}>Sign in to access your portal</Text>
        </View>

        {/* The Login Card */}
        <View style={styles.loginCard}>
          <Text style={styles.inputLabel}>Email Address</Text>
          <TextInput 
            style={styles.input} 
            placeholder="email@student.edu" 
            value={email} 
            onChangeText={(t) => {setEmail(t); setError("");}} 
            autoCapitalize="none"
            placeholderTextColor={Colors.gray}
          />

          <Text style={styles.inputLabel}>Password</Text>
          <TextInput 
            style={styles.input} 
            placeholder="••••••••" 
            secureTextEntry 
            value={password} 
            onChangeText={(t) => {setPassword(t); setError("");}} 
            placeholderTextColor={Colors.gray}
          />

          {error ? <Text style={styles.errorText}>❌ {error}</Text> : null}

          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Helper Link */}
        <TouchableOpacity style={{marginTop: 30, alignSelf: 'center'}}>
          <Text style={[styles.subText, {fontWeight: '700', color: Colors.primary}]}>
            Forgot Password?
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}