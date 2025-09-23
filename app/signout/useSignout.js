// app/signout/useSignout.js
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function useSignout() {
  const router = useRouter();

  const handleSignout = async () => {
    try {
      await signOut(auth);
      // Redirect to auth page after signout
      router.replace("/auth/auth");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return handleSignout;
}
