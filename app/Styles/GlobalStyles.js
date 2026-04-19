import { StyleSheet, Platform } from "react-native";

export const Colors = {
  light: {
    background: "#F4F7FE", // Modern light background
    text: "#1B2559",       // Deep navy text
    subText: "#8F9BBA",    // Muted grey
    card: "#FFFFFF",
    cardBorder: "#E0E5F2",
    input: "#FFFFFF",
    border: "#D1D5DB",
  },
  dark: {
    background: "#0B1437", // Deep Navy background
    text: "#FFFFFF",
    subText: "#A3AED0",
    card: "#111C44",
    cardBorder: "#1B2559",
    input: "#1B2559",
    border: "#2B3674",
  },
  primary: "#4318FF",    // Brand Blue
  secondary: "#6C63FF",
  pink: "#FF5B99",       // Used for status dots/time
  orange: "#FF9921",
  green: "#01B574",
  white: "#FFFFFF",
  danger: "#EE5D50",
  gray: "#A3AED0",
};

export const getGlobalStyles = (theme = "light") => {
  const isDark = theme === "dark";
  const activeColors = Colors[isDark ? "dark" : "light"];

  return StyleSheet.create({
    // --- MAIN CONTAINERS ---
    container: {
      flex: 1,
      backgroundColor: activeColors.background,
      paddingHorizontal: 20,
    },
    scrollPadding: {
      paddingBottom: 100, // Bottom Tab bar ke liye extra space
    },

    statValue: {
      fontSize: 24,
      fontWeight: '800',
      // Dark mode mein visibility behtar karne ke liye light blue use kiya hai
      color: isDark ? "#7090FF" : Colors.primary, 
    },

    // --- INTERESTING CARD DECORATION ---
    balanceCardDecorator: {
      position: 'absolute',
      right: -20,
      top: -20,
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: 'rgba(255,255,255,0.1)',
    },
    
    whiteButton: {
      backgroundColor: Colors.white,
      paddingVertical: 12,
      borderRadius: 12,
      marginTop: 10,
      alignItems: 'center',
    },

    whiteButtonText: {
      color: Colors.primary,
      fontWeight: '800',
    },

    // --- ALIGNMENT HELPERS ---
    subjectBox: {
      width: '48%',
    },

    modalBackdrop: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.4)',
      justifyContent: 'center',
      alignItems: 'flex-end',
    },
    

    // --- HEADERS & TYPOGRAPHY ---
    headerSection: {
      marginTop: 60,
      marginBottom: 20,
    },
    heading: {
      fontSize: 28,
      fontWeight: "800",
      color: activeColors.text,
      letterSpacing: -0.5,
    },
    subText: {
      fontSize: 15,
      fontWeight: "500",
      color: activeColors.subText,
      marginBottom: 10,
    },
    sectionGap: {
      marginTop: 25,
      marginBottom: 10,
    },

    // --- CARDS (HOMESCREEN & DASHBOARD) ---
    card: {
      backgroundColor: activeColors.card,
      borderRadius: 22,
      padding: 20,
      marginVertical: 10,
      borderWidth: 1,
      borderColor: activeColors.cardBorder,
      ...Platform.select({
        ios: {
          shadowColor: "#7090B0",
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.12,
          shadowRadius: 20,
        },
        android: {
          elevation: 5,
        },
      }),
    },
    primaryCard: {
      backgroundColor: Colors.primary,
      borderRadius: 25,
      elevation: 8,
    },
    
    // Stats Row (GPA/CGPA)
    row: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 5,
    },
    halfCard: {
      width: '48%',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 100,
    },

    // Dashboard Data Text
    whiteLabel: {
      color: Colors.white,
      opacity: 0.9,
      fontSize: 14,
      fontWeight: "600",
    },
    pointsText: {
      color: Colors.white,
      fontSize: 34,
      fontWeight: "900",
      marginVertical: 8,
    },
    statValue: {
      fontSize: 24,
      fontWeight: '800',
      color: Colors.primary,
    },

    // --- TEST CARDS (WITH PRESS FEEDBACK) ---
    testCard: {
      backgroundColor: activeColors.card,
      borderRadius: 20,
      padding: 20,
      marginVertical: 8,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: activeColors.cardBorder,
    },
    testTitle: {
      fontSize: 17,
      fontWeight: '700',
      color: activeColors.text,
    },
    testTime: {
      fontSize: 14,
      color: Colors.pink,
      marginTop: 4,
    },
    statusDot: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: Colors.pink,
    },

    // This simulates the "Hover/Press" effect
    pressedItem: {
      opacity: 0.85,
      transform: [{ scale: 0.97 }],
    },

    // --- SUBJECT CARDS ---
    subjectCardBase: {
      borderRadius: 22,
      padding: 25,
      minHeight: 130,
      justifyContent: "center",
      marginVertical: 8,
      width: '100%', // Subjects screen ke liye full width
    },
    subjectTitle: {
      color: Colors.white,
      fontSize: 18,
      fontWeight: "700",
    },

    // --- INPUTS & FORMS (ASK & LOGIN SCREEN) ---
    inputLabel: {
      fontSize: 14,
      fontWeight: "700",
      color: activeColors.text,
      marginTop: 15,
      marginLeft: 5,
    },
    input: {
      backgroundColor: activeColors.input,
      color: activeColors.text,
      borderWidth: 1.5,
      borderColor: activeColors.border,
      borderRadius: 16,
      padding: 16,
      fontSize: 16,
      marginTop: 8,
    },
    askInput: {
      minHeight: 150,
      textAlignVertical: 'top',
    },

    // --- BUTTONS ---
    button: {
      backgroundColor: Colors.primary,
      paddingVertical: 18,
      borderRadius: 18,
      alignItems: "center",
      justifyContent: "center",
      marginTop: 20,
      shadowColor: Colors.primary,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.3,
      shadowRadius: 10,
      elevation: 5,
    },
    buttonText: {
      color: Colors.white,
      fontSize: 17,
      fontWeight: "700",
    },

    // --- PROFILE SCREEN SPECIFICS ---
    avatarCircle: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      alignSelf: 'center',
      marginBottom: 20,
    },
    avatarLetter: {
      color: Colors.white,
      fontSize: 36,
      fontWeight: 'bold',
    },
    logoutButton: {
      marginTop: 30,
      padding: 18,
      borderRadius: 18,
      borderWidth: 2,
      borderColor: Colors.danger,
      alignItems: 'center',
    },
    logoutText: {
      color: Colors.danger,
      fontWeight: 'bold',
      fontSize: 16,
    },

 // --- PROFILE HEADER ---
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 60,
      marginBottom: 20,
    },
    profileHeaderButton: {
      width: 45,
      height: 45,
      borderRadius: 22.5,
      backgroundColor: Colors.primary,
      justifyContent: 'center',
      alignItems: 'center',
      elevation: 4,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 5,
    },
    profileHeaderLetter: {
      color: Colors.white,
      fontSize: 18,
      fontWeight: 'bold',
    },

    // --- SIDE MODAL (HOVER SCREEN) ---
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.3)', // Dim background
      justifyContent: 'center',
      alignItems: 'flex-end', // Right side se ayega
    },
    profileModalContent: {
      width: '75%',
      height: '100%',
      backgroundColor: activeColors.card,
      padding: 30,
      paddingTop: 80,
      borderTopLeftRadius: 30,
      borderBottomLeftRadius: 30,
    },
    menuItem: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderBottomColor: activeColors.border,
    },
    menuItemText: {
      fontSize: 16,
      fontWeight: '600',
      color: activeColors.text,
      marginLeft: 15,
    },   
// --- LOGIN SCREEN SPACING FIX (image_f48261.png) ---
    centerContent: { 
      flex: 1, 
      justifyContent: 'center', 
      paddingTop: 80, // Status bar se kafi niche
      paddingBottom: 40 
    },

    // --- SUBJECT CARD TEXT FIX (image_f4898b.png) ---
   // --- SUBJECT CARD PREMIUM FIX ---
subjectBox: {
  width: '48%', // Ensures two columns with gap
  marginBottom: 15,
},
subjectCardBase: {
  borderRadius: 24,
  padding: 20,
  minHeight: 160, 
  justifyContent: "space-between",
  alignItems: 'flex-start',
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.1,
  shadowRadius: 15,
  elevation: 8,
},
iconCircle: {
  width: 42,
  height: 42,
  borderRadius: 14,
  backgroundColor: 'rgba(255, 255, 255, 0.25)',
  justifyContent: 'center',
  alignItems: 'center',
},

// --- RIGHT-SIDE MODAL FIX ---
modalBackdrop: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)', 
  justifyContent: 'center',
  alignItems: 'flex-end', // Pushes to right
},
profileModalContent: {
  backgroundColor: isDark ? '#111C44' : '#FFFFFF',
  width: '80%',
  height: '100%',
  padding: 25,
  paddingTop: Platform.OS === 'ios' ? 70 : 50,
  borderTopLeftRadius: 35, // Curved only on the entering side
  borderBottomLeftRadius: 35,
},
modalAvatarCircle: {
  width: 90,
  height: 90,
  borderRadius: 45,
  backgroundColor: Colors.primary,
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginBottom: 15,
  shadowColor: Colors.primary,
  shadowOpacity: 0.2,
  shadowRadius: 10,
},

    // --- ERROR TEXT (No Alert) ---
    errorText: {
      color: Colors.danger,
      fontSize: 13,
      fontWeight: '600',
      marginTop: 10,
      textAlign: 'center',
    },
    // Add these inside your getGlobalStyles = (theme) => { ... return StyleSheet.create({ ... }) }

    // --- NAVIGATION & HEADER ---
    backButton: {
      width: 45,
      height: 45,
      borderRadius: 15,
      borderWidth: 1,
      borderColor: activeColors.cardBorder,
      justifyContent: 'center',
      alignItems: 'center',
    },
    
    // --- CATEGORY CHIPS ---
    chipContainer: {
      flexDirection: 'row',
      marginTop: 10,
      marginBottom: 20,
    },
    chip: {
      paddingHorizontal: 20,
      paddingVertical: 12,
      borderRadius: 14,
      marginRight: 10,
      borderWidth: 1.5,
      borderColor: activeColors.cardBorder,
      backgroundColor: activeColors.card,
    },
    chipActive: {
      backgroundColor: Colors.primary,
      borderColor: Colors.primary,
    },
    chipText: {
      fontWeight: "700",
      color: activeColors.subText,
    },
    chipTextActive: {
      color: Colors.white,
    },

    // --- FEATURE AREA ---
    featureRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginTop: 20,
    },
    featureCard: {
      flex: 1,
      backgroundColor: activeColors.card,
      borderRadius: 20,
      padding: 15,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: activeColors.cardBorder,
    },
    featureMargin: {
      marginRight: 15,
    },
    charCount: {
      textAlign: 'right',
      padding: 10,
      color: activeColors.subText,
      fontSize: 12,
    },

    // Add these to your StyleSheet.create inside getGlobalStyles
sectionHeaderRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: 25,
  marginBottom: 10,
},
sectionTitle: {
  fontSize: 20,
  fontWeight: "800",
  color: activeColors.text,
},
viewAllText: {
  fontSize: 14,
  fontWeight: "600",
  color: Colors.primary,
},
servicesGrid: {
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
},


  // --- LOGIN SCREEN DECORATION (Updated to Brand Blue) ---
  loginTopCircle: {
    position: 'absolute',
    top: -150,
    right: -100,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: Colors.primary, // Switched to Brand Blue
    opacity: 0.1, 
  },
  loginBottomCircle: {
    position: 'absolute',
    bottom: -200,
    left: -150,
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: Colors.primary, // Switched to Brand Blue
    opacity: 0.05,
  },

  // --- REFINED FORM CONTAINER ---
  loginCard: {
    backgroundColor: activeColors.card,
    borderRadius: 30,
    padding: 25,
    width: '100%',
    marginTop: 40,
    // Premium Soft Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 10,
  },
  
  loginHeaderSection: {
    alignItems: 'center',
    marginBottom: 10, // Reduced space to keep it clean after removing the tag
  },
  // Add these inside the return object of getGlobalStyles(theme)
editHeader: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 20,
},
profileImageContainer: {
  alignSelf: "center",
  position: "relative",
  marginVertical: 30,
},
avatarCircle: {
  width: 110,
  height: 110,
  borderRadius: 55,
  backgroundColor: Colors.primary,
  justifyContent: "center",
  alignItems: "center",
},
cameraBadge: {
  position: "absolute",
  bottom: 5,
  right: 5,
  backgroundColor: Colors.primary,
  padding: 8,
  borderRadius: 20,
  borderWidth: 3,
  borderColor: theme === "dark" ? "#0B1437" : "#FFF",
},
inputLabel: {
  fontSize: 14,
  fontWeight: "700",
  marginBottom: 8,
  marginTop: 15,
  color: theme === "dark" ? "#AEB7DF" : "#2B3674",
},
textInput: {
  height: 50,
  borderRadius: 15,
  borderWidth: 1,
  paddingHorizontal: 15,
  fontSize: 16,
  borderColor: theme === "dark" ? "#222E5F" : "#E0E5F2",
  backgroundColor: theme === "dark" ? "#111C44" : "#FFF",
  color: theme === "dark" ? "#FFF" : "#2B3674",
},
submitButton: {
  backgroundColor: Colors.primary,
  height: 60,
  borderRadius: 20,
  justifyContent: "center",
  alignItems: "center",
  marginTop: 40,
},
submitButtonText: {
  color: "#FFF",
  fontSize: 18,
  fontWeight: "bold",
},
halfInputContainer: {
  width: "48%",
},

// Inside your getGlobalStyles return object:

container: {
  flex: 1,
  backgroundColor: theme === "dark" ? "#0B1437" : "#F4F7FE",
  paddingTop: Platform.OS === 'ios' ? 50 : 30, // Adds space for the notch/status bar
},

editHeader: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 20,
  marginTop: 10, // Extra breathing room
},

scrollPadding: {
  paddingHorizontal: 20,
  paddingBottom: 40,
  paddingTop: 10, // Ensures content doesn't touch the very top
},


// Add these to your GlobalStyles.js inside the return of getGlobalStyles
container: {
  flex: 1,
  backgroundColor: theme === "dark" ? "#0B1437" : "#F4F7FE",
  paddingTop: Platform.OS === 'ios' ? 50 : 20, // Fixes the "Too high" issue
},
profileModalContent: {
  backgroundColor: theme === 'dark' ? '#111C44' : '#FFFFFF',
  width: '80%',
  height: '100%',
  padding: 20,
  paddingTop: 60,
  borderTopRightRadius: 30,
  borderBottomRightRadius: 30,
},
menuHeader: {
  fontSize: 24,
  fontWeight: '800',
  color: theme === 'dark' ? '#FFFFFF' : '#2B3674',
  marginBottom: 30,
  paddingLeft: 10,
},
menuItemCard: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: theme === 'dark' ? '#1B254B' : '#F4F7FE',
  padding: 16,
  borderRadius: 20,
  marginBottom: 15,
},
menuItemText: {
  fontSize: 16,
  fontWeight: '600',
  marginLeft: 15,
  color: theme === 'dark' ? '#FFFFFF' : '#2B3674',
},
logoutCard: {
  backgroundColor: theme === 'dark' ? 'rgba(238, 93, 108, 0.1)' : '#FFF5F5',
},
logoutText: {
  color: '#EE5D6C',
},




// --- MODAL & MENU ---
modalBackdrop: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)', // Slightly deeper backdrop
  justifyContent: 'center',
  alignItems: 'flex-start', // Slides in from left for premium drawer feel
},
profileModalContent: {
  backgroundColor: isDark ? '#111C44' : '#FFFFFF',
  width: '80%',
  height: '100%',
  padding: 20,
  paddingTop: Platform.OS === 'ios' ? 70 : 50,
  borderTopRightRadius: 35,
  borderBottomRightRadius: 35,
  // Clean shadow for Light Mode
  ...Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.1,
      shadowRadius: 20,
    },
    android: {
      elevation: 8,
    },
  }),
},

// --- BIG PROFILE ICON (NEW) ---
modalAvatarCircle: {
  width: 90,
  height: 90,
  borderRadius: 45,
  backgroundColor: isDark ? 'rgba(67, 24, 255, 0.1)' : '#F4F7FE', // Ghost circle
  justifyContent: 'center',
  alignItems: 'center',
  alignSelf: 'center',
  marginBottom: 20,
  borderWidth: 2,
  borderColor: isDark ? 'rgba(255,255,255,0.05)' : '#E0E5F2',
},
modalAvatarLetter: {
  fontSize: 34,
  fontWeight: '900',
  color: Colors.primary,
},

// --- RIGHT SIDE MODAL DRAWER ---
modalBackdrop: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.5)', 
  justifyContent: 'center',
  alignItems: 'flex-end', // THIS pushes the menu to the RIGHT side
},

profileModalContent: {
  backgroundColor: isDark ? '#111C44' : '#FFFFFF',
  width: '80%',
  height: '100%',
  padding: 20,
  paddingTop: Platform.OS === 'ios' ? 70 : 50,
  // Rounding the LEFT corners now because it's coming from the right
  borderTopLeftRadius: 35,
  borderBottomLeftRadius: 35,
  
  ...Platform.select({
    ios: {
      shadowColor: "#000",
      shadowOffset: { width: -5, height: 0 }, // Shadow points to the left
      shadowOpacity: 0.1,
      shadowRadius: 15,
    },
    android: {
      elevation: 10,
    },
  }),
},
  });

  
};