import { useEffect, useState, useRef } from "react";
import { View, Text, TextInput, StyleSheet, Pressable, Alert, Platform, Animated, Easing, ScrollView, KeyboardAvoidingView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { LinearGradient } from "expo-linear-gradient";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

// Web date input
const DateInputWeb = ({ value, onChange }) => (
  <div style={{ marginBottom: 15 }}>
    <DatePicker
      selected={value}
      onChange={onChange}
      maxDate={new Date()}
      showMonthDropdown
      showYearDropdown
      dropdownMode="select"
      dateFormat="MMMM d, yyyy"
      className="custom-date-input"
      calendarClassName="custom-calendar"
    />
    <style jsx global>{`
      .custom-date-input { padding: 12px; border-radius: 8px; border: 1px solid #ddd; font-size: 16px; width: 100%; background-color: #f9f9f9; }
      .custom-calendar { font-family: sans-serif; border-radius: 12px; overflow: hidden; box-shadow: 0 6px 16px rgba(0,0,0,0.15); border: 1px solid #ddd; }
      .react-datepicker__header { background-color: #2ecc71; color: white; border-bottom: none; padding-top: 10px; }
      .react-datepicker__day--selected, .react-datepicker__day--keyboard-selected { background-color: #27ae60 !important; color: white !important; border-radius: 50%; }
      .react-datepicker__day:hover { background-color: #a3e4b3 !important; border-radius: 50%; }
    `}</style>
  </div>
);

const AuthScreen = () => {
  const router = useRouter();
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [middleName, setMiddleName] = useState("");
  const [lastName, setLastName] = useState("");
  const [birthdate, setBirthdate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const animatedValue = useRef(new Animated.Value(0)).current;

  // Background gradient animation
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
  const animatedGreenYellow = animatedValue.interpolate({ inputRange: [0, 1], outputRange: ["#2ecc71", "#f1c40f"] });
  const animatedBluePurple = animatedValue.interpolate({ inputRange: [0, 1], outputRange: ["#3498db", "#9b59b6"] });

  const resetForm = () => {
    setEmail(""); setPassword(""); setFirstName(""); setMiddleName(""); setLastName(""); setBirthdate(new Date());
  };

  const handleAuth = async () => {
    if (!email.trim() || !password.trim()) {
      return Platform.OS === "web"
        ? alert("Please enter email and password")
        : Alert.alert("Validation", "Please enter email and password");
    }

    try {
      if (isSignup) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        await setDoc(doc(db, "users", user.uid), {
          firstName, middleName, lastName, birthdate: birthdate.toISOString(), email,
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      resetForm();
      router.replace("/"); // redirect to home
    } catch (error) {
      console.error(error.message);
      Platform.OS === "web" ? alert(error.message) : Alert.alert("Authentication Error", error.message);
    }
  };

  return (
    <View style={styles.gradient}>
      {/* Animated background */}
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity1 }]}>
        <LinearGradient colors={["#43cea2", "#185a9d"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity2 }]}>
        <LinearGradient colors={["#6a11cb", "#2ecc71"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
      </Animated.View>

      <SafeAreaView style={{ flex: 1, width: "100%" }}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          <ScrollView
            contentContainerStyle={{
              flexGrow: 1,
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              paddingHorizontal: 16,
            }}
          >
            <View style={styles.card}>
              <Text style={styles.title}>{isSignup ? "Create an Account" : "Sign In"}</Text>

              <View style={styles.form}>
                {isSignup && (
                  <>
                    <TextInput style={styles.input} placeholder="First Name" value={firstName} onChangeText={setFirstName} />
                    <TextInput style={styles.input} placeholder="Middle Name" value={middleName} onChangeText={setMiddleName} />
                    <TextInput style={styles.input} placeholder="Last Name" value={lastName} onChangeText={setLastName} />

                    {Platform.OS === "web" ? (
                      <DateInputWeb value={birthdate} onChange={setBirthdate} />
                    ) : (
                      <>
                        <Pressable style={[styles.input, { justifyContent: "center" }]} onPress={() => setShowDatePicker(true)}>
                          <Text>Birthdate: {birthdate.toDateString()}</Text>
                        </Pressable>
                        <DateTimePickerModal
                          isVisible={showDatePicker}
                          mode="date"
                          date={birthdate}
                          onConfirm={date => { setShowDatePicker(false); setBirthdate(date); }}
                          onCancel={() => setShowDatePicker(false)}
                          maximumDate={new Date()}
                        />
                      </>
                    )}
                  </>
                )}

                <TextInput
                  style={styles.input}
                  placeholder="Email"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Password"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />
              </View>

              <Animated.View style={[styles.animatedButton, { backgroundColor: animatedGreenYellow }]}>
                <Pressable style={styles.pressable} onPress={handleAuth}>
                  <Text style={styles.buttonText}>{isSignup ? "Sign Up" : "Sign In"}</Text>
                </Pressable>
              </Animated.View>

              <Animated.View style={[styles.animatedButton, { backgroundColor: animatedBluePurple }]}>
                <Pressable style={styles.pressable} onPress={() => { setIsSignup(!isSignup); resetForm(); }}>
                  <Text style={styles.buttonText}>{isSignup ? "Already have an account? Sign In" : "Don't have an account? Sign Up"}</Text>
                </Pressable>
              </Animated.View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

export default AuthScreen;

const styles = StyleSheet.create({
  gradient: { flex: 1, backgroundColor: "#000" },
  card: {
    width: "100%",
    maxWidth: 400,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  container: { flex: 1 },
  title: { marginBottom: 20, fontSize: 26, fontWeight: "700", color: "#27ae60", textAlign: "center" },
  form: { width: "100%", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    alignItems: "center",
  },
  animatedButton: { borderRadius: 10, marginVertical: 10, width: "100%" },
  pressable: { paddingVertical: 14, paddingHorizontal: 20, alignItems: "center" },
  buttonText: { color: "white", fontSize: 16, fontWeight: "600", textAlign: "center" },
});
