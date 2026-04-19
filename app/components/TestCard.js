import React, { useContext, useRef } from "react";
import { Text, View, Pressable, Animated } from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles } from "app/Styles/GlobalStyles.js";

export default function TestCard({ title, time }) {
  const { theme } = useContext(AppContext);
  const styles = getGlobalStyles(theme);

  // Animation value initialization
  const scaleValue = useRef(new Animated.Value(1)).current;

  // Jab touch start ho (Slow shrink)
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.95, // Thora zyada chota hoga taake feel ho
      useNativeDriver: true,
      friction: 7,   // Smoothness control
      tension: 40,
    }).start();
  };

  // Jab touch khatam ho (Slow bounce back)
  const handlePressOut = () => {
    Animated.spring(scaleValue, {
      toValue: 1,
      useNativeDriver: true,
      friction: 7,
      tension: 40,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleValue }] }}>
      <Pressable 
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.testCard} // No more inline styling!
        onPress={() => console.log(`${title} Opening...`)}
      >
        <View>
          <Text style={styles.testTitle}>{title}</Text>
          <Text style={styles.testTime}>{time} remaining</Text>
        </View>
        
        {/* Pink Status Dot */}
        <View style={styles.statusDot} />
      </Pressable>
    </Animated.View>
  );
}