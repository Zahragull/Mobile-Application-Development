import React, { useContext, useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  StatusBar,
  Alert,
  Platform
} from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles } from "app/Styles/GlobalStyles.js";
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function EditProfileScreen({ navigation }) {
  const { theme, user, setUser } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light");
  const isDark = theme === "dark";

  // Form State - Pre-filled with global user data
  const [name, setName] = useState(user?.name || "");
  const [semester, setSemester] = useState(user?.semester || "");
  const [courses, setCourses] = useState(user?.courses || "");
  const [gpa, setGpa] = useState(user?.gpa || "");
  const [cgpa, setCgpa] = useState(user?.cgpa || "");

  // Update Logic using async/await
  const handleUpdate = async () => {
    if (!name || !semester) {
      Alert.alert("Error", "Please fill name and semester at least.");
      return;
    }

    try {
      const updatedUser = { 
        ...user, 
        name, 
        semester, 
        courses,
        gpa, 
        cgpa 
      };
      
      // 1. Save to AsyncStorage for persistence
      await AsyncStorage.setItem("user_data", JSON.stringify(updatedUser));
      
      // 2. Update Context so Home Screen updates immediately
      setUser(updatedUser); 
      
      Alert.alert("Success", "Student profile updated!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Error", "Failed to save profile.");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      {/* Dynamic StatusBar based on theme */}
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      
      <ScrollView 
        contentContainerStyle={styles.scrollPadding} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* Header Section */}
        <View style={styles.editHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Ionicons 
              name="arrow-back" 
              size={28} 
              color={isDark ? "#FFF" : "#2B3674"} 
            />
          </TouchableOpacity>
          <Text style={styles.heading}>Edit Profile</Text>
        </View>

        {/* Profile Picture & Camera Icon Badge */}
        <View style={styles.profileImageContainer}>
          <View style={styles.avatarCircle}>
            <Text style={styles.profileHeaderLetter}>
              {name ? name[0].toUpperCase() : "S"}
            </Text>
          </View>
          <TouchableOpacity style={styles.cameraBadge}>
            <Ionicons name="camera" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* Input Fields Section */}
        <View>
          <Text style={styles.inputLabel}>Full Name</Text>
          <TextInput 
            style={styles.textInput} 
            value={name} 
            onChangeText={setName} 
            placeholder="Enter full name"
            placeholderTextColor="#A3AED0"
          />

          <Text style={styles.inputLabel}>Current Semester</Text>
          <TextInput 
            style={styles.textInput} 
            value={semester} 
            onChangeText={setSemester} 
            placeholder="e.g. 6th"
            placeholderTextColor="#A3AED0"
          />

          <Text style={styles.inputLabel}>Enrolled Courses</Text>
          <TextInput 
            style={styles.textInput} 
            value={courses} 
            onChangeText={setCourses} 
            placeholder="CS, Math, Physics..."
            placeholderTextColor="#A3AED0"
          />

          {/* GPA & CGPA Row */}
          <View style={styles.row}>
            <View style={styles.halfInputContainer}>
              <Text style={styles.inputLabel}>GPA</Text>
              <TextInput 
                style={styles.textInput} 
                value={gpa} 
                keyboardType="numeric" 
                onChangeText={setGpa} 
                placeholder="3.8"
              />
            </View>
            <View style={styles.halfInputContainer}>
              <Text style={styles.inputLabel}>CGPA</Text>
              <TextInput 
                style={styles.textInput} 
                value={cgpa} 
                keyboardType="numeric" 
                onChangeText={setCgpa} 
                placeholder="3.7"
              />
            </View>
          </View>
        </View>

        {/* Update Button */}
        <TouchableOpacity 
          style={styles.submitButton} 
          onPress={handleUpdate}
          activeOpacity={0.8}
        >
          <Text style={styles.submitButtonText}>Update Profile</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}