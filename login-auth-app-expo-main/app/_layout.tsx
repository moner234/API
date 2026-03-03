// app/_layout.tsx
import { useEffect } from "react";
import { Stack, useRouter } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "../hooks/useAuth";
import { Colors } from "../constants/theme";

function NavigationGuard() {
  const { user, isNewUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      if (!user) router.replace("/login");
      else if (isNewUser) router.replace("/setup");
      else router.replace("/home");
    }, 0);
    return () => clearTimeout(t);
  }, [user, isNewUser]);

  return null;
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StatusBar style="light" backgroundColor={Colors.bg} />
        <NavigationGuard />
        <Stack screenOptions={{ headerShown: false }} />
      </AuthProvider>
    </SafeAreaProvider>
  );
}