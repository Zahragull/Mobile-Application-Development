import React, { useRef } from "react";
import { Text, Animated, Pressable, View } from "react-native";
import { Ionicons } from '@expo/vector-icons';
import { getGlobalStyles } from "app/Styles/GlobalStyles.js";

export default function SubjectCard({ title, color, icon, time, onPress, theme }) {
  const styles = getGlobalStyles(theme);
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleValue, { toValue: 0.95, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleValue, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }], width: '100%' }}>
      <Pressable 
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        style={[styles.subjectCardBase, { backgroundColor: color }]} 
      >
        {/* Modern Icon Bubble */}
        <View style={styles.iconCircle}>
          <Ionicons name={icon || "book"} size={22} color="white" />
        </View>

        <View>
          <Text style={styles.subjectTitle}>{title}</Text>
          {time && <Text style={[styles.testTime, { color: 'rgba(255,255,255,0.8)' }]}>{time}</Text>}
        </View>
      </Pressable>
    </Animated.View>
  );
}