// app/goals/index.jsx
import { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet, Animated, Easing, Platform, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient"; // ✅ normal LinearGradient

const Goals = () => {
  const { goals, fetchGoals, deleteGoal } = useGoals();
  const router = useRouter();

  // Fetch goals on mount
  useEffect(() => {
    fetchGoals();
  }, []);

  // Animation setup
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([ 
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 4000,
          easing: Easing.linear,
          useNativeDriver: false, // must be false for colors/opacity
        }),
        Animated.timing(animatedValue, {
          toValue: 0,
          duration: 4000,
          easing: Easing.linear,
          useNativeDriver: false,
        }),
      ])
    ).start();
  }, [animatedValue]);

  // Gradient opacities
  const opacity1 = animatedValue;
  const opacity2 = animatedValue.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  // Button colors
  const animatedEditColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#3498db", "#9b59b6"],
  });
  const animatedDeleteColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#e74c3c", "#e67e22"],
  });

  const confirmDelete = (id) => {
    if (Platform.OS === "web") {
      if (window.confirm("Are you sure you want to delete this goal?")) {
        deleteGoal(id);
      }
    } else {
      Alert.alert(
        "Delete Goal",
        "Are you sure you want to delete this goal?",
        [
          {
            text: "Cancel",
            style: "cancel",
          },
          {
            text: "Delete",
            onPress: () => deleteGoal(id),
            style: "destructive",
          },
        ]
      );
    }
  };

  return (
    <View style={styles.gradient}>
      {/* Animated background gradients */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity1 }]}>
        <LinearGradient
          colors={["#43cea2", "#185a9d"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity2 }]}>
        <LinearGradient
          colors={["#6a11cb", "#2ecc71"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Your Goals</Text>

        {goals.length === 0 ? (
          <Text style={styles.emptyText}>No goals yet. Add some!</Text>
        ) : (
          goals.map((item) => (
            <View key={item.id} style={styles.goalItem}>
              <View style={styles.goalTextWrapper}>
                <Text style={styles.goalText}>{item.goal || "Untitled Goal"}</Text>
                <Text style={styles.progressText}>
                  Progress: {item.progress ?? 0}
                </Text>
              </View>

              <View style={styles.actions}>
                <Animated.View
                  style={[styles.animatedButton, { backgroundColor: animatedEditColor }]}
                >
                  <Link
                    href={`/goals/update?id=${item.id}`}
                    style={styles.buttonText}
                  >
                    <Ionicons name="pencil-outline" size={18} color="white" />
                  </Link>
                </Animated.View>

                <Animated.View
                  style={[styles.animatedButton, { backgroundColor: animatedDeleteColor }]}
                >
                  <Text
                    style={styles.buttonText}
                    onPress={() => confirmDelete(item.id)}
                  >
                    <Ionicons name="trash-outline" size={18} color="white" />
                  </Text>
                </Animated.View>
              </View>
            </View>
          ))
        )}
      </SafeAreaView>
    </View>
  );
};

export default Goals;

const styles = StyleSheet.create({
  gradient: { flex: 1, backgroundColor: "#000" },
  container: { flex: 1, paddingTop: 30, paddingHorizontal: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20, fontWeight: "600", color: "#fff" },
  goalItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 10,
  },
  goalTextWrapper: { flex: 1, marginRight: 10 },
  goalText: { fontSize: 18, fontWeight: "500", color: "#fff" },
  progressText: { fontSize: 16, color: "#ccc", marginTop: 4 },
  actions: { flexDirection: "row", gap: 10 },
  animatedButton: { borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12, alignItems: "center", justifyContent: "center" },
  buttonText: { color: "white", fontWeight: "600", textAlign: "center" },
  emptyText: { textAlign: "center", marginTop: 50, fontSize: 16, color: "#ccc" },
});
