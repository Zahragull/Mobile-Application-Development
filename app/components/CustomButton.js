import React, { useContext } from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";

export default function CustomButton({ title, onPress, style }) {
  const { theme } = useContext(AppContext);
  const styles = getGlobalStyles(theme);

  return (
    <TouchableOpacity 
      style={[styles.button, localStyles.buttonBase, style]} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const localStyles = StyleSheet.create({
  buttonBase: {
    // Keep specialized layout logic here, colors come from Global
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  }
});