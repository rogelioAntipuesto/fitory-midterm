// app/(tabs)/about.jsx
import { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated, Easing } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function About() {
  const animatedValue = useRef(new Animated.Value(0)).current;

  // Animate loop (same as Home)
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(animatedValue, {
          toValue: 1,
          duration: 4000,
          easing: Easing.linear,
          useNativeDriver: false,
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

  // Background gradient crossfade
  const opacity1 = animatedValue;
  const opacity2 = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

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

      {/* Content */}
      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>About This Fitory App</Text>
          <Text style={styles.text}>
            This app helps you create, track, and manage your personal goals.
          </Text>
          <Text style={styles.text}>
            Built with React Native + Expo Router + Firebase 
          </Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    backgroundColor: "#000",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "rgba(255,255,255,0.08)", // subtle glass effect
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
  fontSize: 30,            // slightly bigger
  fontWeight: "900",
  color: "#fff",
  textAlign: "center",
  letterSpacing: 1.2,
  textShadowColor: "rgba(0,0,0,0.4)",
  textShadowOffset: { width: 2, height: 2 },
  textShadowRadius: 4,
},
  text: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 12,
    color: "rgba(255,255,255,0.9)",
    lineHeight: 24,
    fontWeight: "500",
  },
});

