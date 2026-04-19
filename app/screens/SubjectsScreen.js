import React, { useContext } from "react";
import { View, Text, FlatList, SafeAreaView } from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";
import SubjectCard from "app/components/SubjectCard.js";

export default function SubjectsScreen() {
  const { theme } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light");
  const isDark = theme === "dark";

  const subjects = [
    { id: "1", name: "Mathematics", color: Colors.primary, icon: "book", time: "09:00 AM" },
    { id: "2", name: "Physics", color: Colors.pink, icon: "flask", time: "11:00 AM" },
    { id: "3", name: "Chemistry", color: Colors.orange, icon: "color-filter", time: "01:00 PM" },
    { id: "4", name: "Reasoning", color: "#747D8C", icon: "bulb", time: "02:30 PM" },
    { id: "5", name: "Computer Science", color: Colors.green, icon: "code-slash", time: "04:00 PM" },
    { id: "6", name: "English", color: "#2ED573", icon: "journal", time: "10:30 AM" },
    { id: "7", name: "Mobile App Dev", color: "#57606F", icon: "apps", time: "12:00 PM" },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#0B1437" : "#F4F7FE" }}>
      <View style={{ flex: 1 }}>
        <FlatList
          data={subjects}
          keyExtractor={(item) => item.id}
          numColumns={2} 
          
          // 2. Ensuring space between columns and rows
          columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 15 }} 
          
          // 3. Extra bottom padding so last card is visible above the tab bar
          contentContainerStyle={{ paddingBottom: 100 }} 
          showsVerticalScrollIndicator={false}

          ListHeaderComponent={() => (
            <View style={[styles.headerSection, { paddingHorizontal: 20 }]}>
              <Text style={styles.heading}>Enrolled Courses</Text>
              <Text style={styles.subText}>Spring 2026 Semester</Text>
            </View>
          )}

          renderItem={({ item }) => (
            <View style={styles.subjectBox}>
              <SubjectCard
                title={item.name}
                color={item.color}
                icon={item.icon}
                time={item.time}
                theme={theme}
                onPress={() => console.log(`Opening ${item.name}`)}
              />
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}