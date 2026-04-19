import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");
        const savedUser = await AsyncStorage.getItem("user_session");
        if (savedTheme) setTheme(savedTheme);
        if (savedUser) setUser(savedUser ? JSON.parse(savedUser) : null);
      } catch (e) {
        console.log("Failed to load session", e);
      }
    };
    loadData();
  }, []);

  return (
    <AppContext.Provider value={{ theme, setTheme, user, setUser }}>
      {children}
    </AppContext.Provider>
  );
};