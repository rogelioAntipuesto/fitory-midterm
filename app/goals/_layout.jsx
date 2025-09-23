// app/goals/_layout.jsx
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { View, Animated, StyleSheet, Dimensions } from "react-native";
import { useRef } from "react";

const { width } = Dimensions.get("window");
const TAB_COUNT = 2; // "Your Goals" + "Create Goal"
const TAB_WIDTH = width / TAB_COUNT;

export default function GoalsLayout() {
  const translateX = useRef(new Animated.Value(0)).current;

  // Animate indicator when tab changes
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
          tabBarActiveTintColor: "#4ceca1ff",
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
            title: "Your Goals",
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? "list" : "list-outline"}
                size={focused ? size + 4 : size}
                color={color}
              />
            ),
          }}
        />

        <Tabs.Screen
          name="create"
          options={{
            title: "Create Goal",
            tabBarIcon: ({ focused, color, size }) => (
              <Ionicons
                name={focused ? "create" : "create-outline"}
                size={focused ? size + 4 : size}
                color={color}
              />
            ),
          }}
        />

        {/* Hidden route for updates */}
        <Tabs.Screen
          name="update"
          options={{
            href: null, // hides from tab bar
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
    bottom: 65,
    left: (TAB_WIDTH - 50) / 2,
    width: 50,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#4ceca1ff",
  },
});
