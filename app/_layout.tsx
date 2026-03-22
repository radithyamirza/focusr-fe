import { useEffect } from "react";
import { Stack, router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "../global.css";
import { useAuthStore } from "../stores/authStore";

export default function RootLayout() {
  const { token, hydrate } = useAuthStore();

  useEffect(() => {
    hydrate().then(() => {
      const currentToken = useAuthStore.getState().token;
      if (currentToken) {
        router.replace("/(app)/");
      } else {
        router.replace("/(auth)/login");
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }} />
    </>
  );
}
