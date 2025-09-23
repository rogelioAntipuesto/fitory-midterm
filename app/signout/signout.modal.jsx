import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Pressable, Animated, Easing, Platform, Alert } from "react-native";
import { useRouter } from "expo-router";
import useSignout from "./useSignout";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

const SignoutModal = () => {
  const handleSignout = useSignout();
  const router = useRouter();
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Animate background gradient
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, { toValue: 1, duration: 4000, easing: Easing.linear, useNativeDriver: false }),
        Animated.timing(animatedValue, { toValue: 0, duration: 4000, easing: Easing.linear, useNativeDriver: false }),
      ])
    ).start();
  }, [animatedValue]);

  const opacity1 = animatedValue;
  const opacity2 = animatedValue.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });

  const animatedBluePurple = animatedValue.interpolate({ inputRange: [0, 1], outputRange: ["#3498db", "#9b59b6"] });
  const animatedRedOrange = animatedValue.interpolate({ inputRange: [0, 1], outputRange: ["#e74c3c", "#e67e22"] });

  return (
    <View style={styles.gradient}>
      {/* Animated background */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity1 }]}>
        <LinearGradient colors={["#43cea2", "#185a9d"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity2 }]}>
        <LinearGradient colors={["#6a11cb", "#2ecc71"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      </Animated.View>

      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Are you sure you want to sign out?</Text>

          <Animated.View style={[styles.animatedButton, { backgroundColor: animatedBluePurple }]}>
            <Pressable style={{ width: "100%", alignItems: "center" }} onPress={() => router.back()}>
              <Text style={styles.buttonText}>Cancel</Text>
            </Pressable>
          </Animated.View>

          <Animated.View style={[styles.animatedButton, { backgroundColor: animatedRedOrange }]}>
            <Pressable style={{ width: "100%", alignItems: "center" }} onPress={handleSignout}>
              <Text style={styles.buttonText}>Sign Out</Text>
            </Pressable>
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default SignoutModal;

const styles = StyleSheet.create({
  gradient: { flex: 1, backgroundColor: "#000" },
  container: { flex: 1, justifyContent: "center", alignItems: "center", paddingHorizontal: 16 },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  title: {
    marginBottom: 20,
    fontSize: 24,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 1.1,
    textShadowColor: "rgba(0,0,0,0.4)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  animatedButton: {
    borderRadius: 10,
    marginVertical: 10,
    width: "100%",
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600", textAlign: "center" },
});
