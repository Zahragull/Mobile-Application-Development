import React, { useContext, useState } from "react";
import { View, Text, ScrollView, Modal, TouchableOpacity, SafeAreaView, Platform } from "react-native";
import { AppContext } from "app/context/AppContext.js";
import { getGlobalStyles, Colors } from "app/Styles/GlobalStyles.js";
import SubjectCard from "app/components/SubjectCard.js"; 
import TestCard from "app/components/TestCard.js";
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  const { theme, user, setTheme, setUser } = useContext(AppContext);
  const styles = getGlobalStyles(theme || "light");
  const [modalVisible, setModalVisible] = useState(false);
  const isDark = theme === "dark"; 

  const services = [
    { id: "1", name: "Attendance", color: Colors.primary, icon: "bar-chart-outline" },
    { id: "2", name: "Library", color: "#6C63FF", icon: "book-outline" },
    { id: "3", name: "Fee Portal", color: Colors.green, icon: "wallet-outline" },
    { id: "4", name: "Date Sheet", color: Colors.orange, icon: "calendar-outline" },
  ];

  const handleLogout = () => {
    setModalVisible(false);
    setUser(null);
    navigation.replace("Login");
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: isDark ? "#0B1437" : "#F4F7FE" }}>
      <View style={styles.container}> 
        <ScrollView 
          // paddingBottom barhane se content bottom tab bar ke piche nahi chupega
          contentContainerStyle={[styles.scrollPadding, { paddingBottom: 130 }]} 
          showsVerticalScrollIndicator={false}
          bounces={true}
        >
          
          {/* Profile Header - "Gull" as primary identifier */}
          <View style={styles.headerContainer}>
            <View>
              <Text style={styles.heading}>Hi {user?.name || "Gull"} 👋</Text>
              <Text style={styles.subText}>SAP ID: {user?.sapId || "5432"} | Sem: {user?.semester || "6th"}</Text>
            </View>
            <TouchableOpacity style={styles.profileHeaderButton} onPress={() => setModalVisible(true)}>
              <Text style={styles.profileHeaderLetter}>{user?.name?.[0] || "G"}</Text>
            </TouchableOpacity>
          </View>

          {/* Balance Card - Using Brand Blue (#4318FF) */}
          <View style={[styles.card, styles.primaryCard]}>
            <View style={styles.balanceCardDecorator} />
            <Text style={styles.whiteLabel}>Total Balance</Text>
            <Text style={styles.pointsText}>300 Points</Text>
            <TouchableOpacity style={styles.whiteButton}>
              <Text style={styles.whiteButtonText}>Take test now</Text>
            </TouchableOpacity>
          </View>

          {/* GPA Row */}
          <View style={styles.row}>
            <View style={[styles.card, styles.halfCard]}>
              <Text style={styles.subText}>GPA</Text>
              <Text style={styles.statValue}>{user?.gpa || "3.8"}</Text>
            </View>
            <View style={[styles.card, styles.halfCard]}>
              <Text style={styles.subText}>CGPA</Text>
              <Text style={styles.statValue}>{user?.cgpa || "3.7"}</Text>
            </View>
          </View>

          {/* Pending Tests Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Pending Tests</Text>
          </View>
          <TestCard title="Law of Motion" time="1d:10Hr remaining" />
          <TestCard title="Chemical Bonding" time="5h:20m remaining" />

          {/* Student Services Section */}
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Student Services</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          {/* Service Grid - Ensuring proper 2-column spacing */}
          <View style={styles.servicesGrid}>
            {services.map((item) => (
              <View key={item.id} style={styles.subjectBox}>
                <SubjectCard
                  title={item.name}
                  color={item.color}
                  icon={item.icon}
                  theme={theme}
                  onPress={() => console.log(`Opening ${item.name}`)}
                />
              </View>
            ))}
          </View>
        </ScrollView>

        {/* --- RIGHT-SIDE MODAL --- */}
        <Modal 
          animationType="fade" 
          transparent={true} 
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableOpacity 
            style={styles.modalBackdrop} 
            activeOpacity={1} 
            onPress={() => setModalVisible(false)}
          >
            {/* Modal slides in from the right as per design */}
            <View style={styles.profileModalContent}>
              <View style={styles.modalAvatarCircle}>
                <Text style={styles.modalAvatarLetter}>{user?.name?.[0] || "G"}</Text>
              </View>

              <Text style={styles.menuHeader}>Settings</Text>
              
              <TouchableOpacity 
                style={styles.menuItemCard} 
                onPress={() => { setModalVisible(false); navigation.navigate("EditProfile"); }}
              >
                <Ionicons name="person-outline" size={22} color={Colors.primary} />
                <Text style={styles.menuItemText}>Edit Profile</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.menuItemCard} 
                onPress={() => { setTheme(isDark ? 'light' : 'dark'); setModalVisible(false); }}
              >
                <Ionicons name={isDark ? "sunny-outline" : "moon-outline"} size={22} color={Colors.primary} />
                <Text style={styles.menuItemText}>{isDark ? "Light Mode" : "Dark Mode"}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.menuItemCard, styles.logoutCard]} 
                onPress={handleLogout}
              >
                <Ionicons name="log-out-outline" size={22} color={Colors.danger} />
                <Text style={[styles.menuItemText, styles.logoutText]}>Logout Account</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
    </SafeAreaView>
  );
}