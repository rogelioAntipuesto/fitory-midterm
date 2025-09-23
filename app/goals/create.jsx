// app/goals/create.jsx
import { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  View,
  Animated,
  Easing,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGoals } from '../../hooks/useGoals';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const Create = () => {
  const [goal, setGoal] = useState('');
  const { createGoal } = useGoals();
  const router = useRouter();

  // Animation setup for background
  const animatedValue = useRef(new Animated.Value(0)).current;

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

  const opacity1 = animatedValue;
  const opacity2 = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 0],
  });

  const handleSubmit = async () => {
    if (!goal.trim()) return;
    await createGoal({ goal, progress: 0 });
    setGoal('');
    Keyboard.dismiss();
    router.push('/goals');
  };

  return (
    <View style={styles.gradient}>
      {/* Animated gradient background */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity1 }]}>
        <LinearGradient
          colors={['#43cea2', '#185a9d']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity2 }]}>
        <LinearGradient
          colors={['#6a11cb', '#2ecc71']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <SafeAreaView style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Create a New Goal</Text>

          <TextInput
            style={styles.input}
            placeholder="What do you want to do?"
            placeholderTextColor="#ddd"
            value={goal}
            onChangeText={setGoal}
          />

          <Pressable onPress={handleSubmit} style={styles.button}>
            <Text style={styles.buttonText}>Add New Goal</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default Create;

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    borderRadius: 8,
    marginBottom: 30,
    color: '#fff',
  },
  button: {
    backgroundColor: '#21cc8d',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
  },
});
