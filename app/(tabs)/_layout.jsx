// app/(tabs)/_layout.jsx
import { Tabs } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Ionicons } from "@expo/vector-icons";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { useRef, useEffect } from "react";

const { width } = Dimensions.get("window");
const TAB_COUNT = 2; // we have 3 tabs: Home, Goals, About
const TAB_WIDTH = width / TAB_COUNT;

export default function TabsLayout() {
  const translateX = useRef(new Animated.Value(0)).current;

  // animate indicator when tab changes
  const animateTo = (index) => {
    Animated.spring(translateX, {
      toValue: TAB_WIDTH * index,
      useNativeDriver: true,
    }).start();
  };

  return (
    <>
      <StatusBar style="light" translucent backgroundColor="transparent" />

      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: "#fff",
          tabBarInactiveTintColor: "rgba(255,255,255,0.6)",
          tabBarStyle: {
            position: "absolute",
            backgroundColor: "rgba(0,0,0,0.6)",
            borderTopWidth: 0,
            elevation: 0,
            shadowOpacity: 0,
            height: 70,
          },
        }}
        screenListeners={{
          state: (e) => {
            const index = e.data.state.index;
            animateTo(index);
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name="home"
                size={focused ? size + 4 : size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="goals/index"
          options={{
            title: "Goals",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name="list"
                size={focused ? size + 4 : size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="about"
          options={{
            title: "About",
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name="information-circle"
                size={focused ? size + 4 : size}
                color={color}
              />
            ),
          }}
        />
      </Tabs>

      {/* Animated indicator bubble */}
      <Animated.View
        style={[
          styles.indicator,
          { transform: [{ translateX }] },
        ]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  indicator: {
    position: "absolute",
    bottom: 65, // just above the tab icons
    left: (TAB_WIDTH - 50) / 2, // center the bubble
    width: 50,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#4ceca1ff",
  },
});
