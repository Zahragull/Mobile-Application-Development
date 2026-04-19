import React, { useState, useContext } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform,
  SafeAreaView 
} from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";

export default function AskScreen({ navigation }) {
  const [question, setQuestion] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("General");
  const { theme } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light");

  const categories = ["General", "Maths", "Physics", "Chemistry", "Coding"];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme === "dark" ? "#0B1437" : "#F4F7FE" }}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView 
          showsVerticalScrollIndicator={false}
          // flexGrow: 1 ensures content expands and scrolls correctly
          contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 20, paddingBottom: 40 }}
        >
          
          {/* Header Section */}
          <View style={[styles.headerContainer, { marginTop: 20, paddingHorizontal: 0 }]}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
              <Ionicons name="arrow-back" size={22} color={Colors.primary} />
            </TouchableOpacity>
          </View>

          <View style={[styles.headerSection, { marginTop: 10 }]}>
            <Text style={styles.heading}>Ask your doubt</Text>
            <Text style={styles.subText}>Experts typically respond within 2 hours.</Text>
          </View>

          {/* Category Selector */}
          <Text style={styles.inputLabel}>Select Subject</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={[styles.chipContainer, { marginHorizontal: -5 }]}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                onPress={() => setSelectedCategory(cat)}
                style={[styles.chip, selectedCategory === cat && styles.chipActive]}
              >
                <Text style={[styles.chipText, selectedCategory === cat && styles.chipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Input Area */}
          <Text style={styles.inputLabel}>Your Question</Text>
          <View style={[styles.card, { padding: 15 }]}>
            <TextInput
              style={[styles.input, styles.askInput, { borderWidth: 1, borderColor: '#E0E5F2' }]}
              placeholder="Describe your problem here..."
              value={question}
              onChangeText={setQuestion}
              multiline
              maxLength={500}
              placeholderTextColor={Colors.gray}
            />
            <Text style={styles.charCount}>{question.length}/500</Text>
          </View>

          {/* Feature Cards (Photo & Voice) */}
          <View style={styles.featureRow}>
              <TouchableOpacity style={[styles.featureCard, styles.featureMargin]}>
                  <Ionicons name="image-outline" size={28} color={Colors.primary} />
                  <Text style={[styles.subText, { marginTop: 5 }]}>Photo</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.featureCard}>
                  <Ionicons name="mic-outline" size={28} color={Colors.secondary} />
                  <Text style={[styles.subText, { marginTop: 5 }]}>Voice</Text>
              </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.button} onPress={() => alert("Submitted!")}>
            <Text style={styles.buttonText}>Submit Question</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}