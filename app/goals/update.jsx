import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useGoals } from "../../hooks/useGoals";

const UpdateGoal = () => {
  const { id } = useLocalSearchParams(); // get goal id from route
  const router = useRouter();
  const { goals, updateGoal } = useGoals();

  // Find the goal to edit
  const goalToEdit = goals.find((g) => g.id === id);

  // Local state
  const [goal, setGoal] = useState("");
  const [progress, setProgress] = useState("0");

  useEffect(() => {
    if (goalToEdit) {
      setGoal(goalToEdit.goal || "");
      setProgress(goalToEdit.progress?.toString() || "0");
    } else {
      // if no goal found, redirect back
      if (Platform.OS === "web") {
        alert("Goal not found");
      } else {
        Alert.alert("Error", "Goal not found");
      }
      router.back();
    }
  }, [goalToEdit]);

  const handleUpdate = () => {
    if (!goal.trim()) {
      if (Platform.OS === "web") {
        alert("Please enter a goal");
      } else {
        Alert.alert("Validation", "Please enter a goal");
      }
      return;
    }

    updateGoal(id, {
      goal,
      progress: Number(progress) || 0,
    });

    router.back();
  };

  // Show loading if goal data isn’t ready yet
  if (!goalToEdit) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="black" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Update Goal</Text>

      <TextInput
        style={styles.input}
        placeholder="Goal title"
        value={goal}
        onChangeText={setGoal}
      />

      <TextInput
        style={styles.input}
        placeholder="Progress"
        value={progress}
        keyboardType="numeric"
        onChangeText={setProgress}
      />

      <Pressable style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Goal</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default UpdateGoal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "black",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});
