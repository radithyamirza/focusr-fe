import { useEffect } from "react";
import { Stack, router } from "expo-router";
import { useAuthStore } from "../../stores/authStore";

export default function AppLayout() {
  const token = useAuthStore((state) => state.token);

  useEffect(() => {
    if (!token) {
      router.replace("/(auth)/login");
    }
  }, [token]);

  return <Stack screenOptions={{ headerShown: false }} />;
}
