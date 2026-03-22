import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useAuthStore } from "@/stores/authStore";

export default function LoginScreen() {
  const { setToken } = useAuthStore();

  const handleLogin = async () => {
    // TODO: integrate with POST /auth/login
    await setToken("demo-token");
    router.replace("/(app)");
  };

  return (
    <View className="flex-1 bg-background items-center justify-center px-6">
      <Text className="text-text-primary text-3xl font-bold mb-2">Focusr</Text>
      <Text className="text-text-muted text-base mb-10">
        Stay focused. Get things done.
      </Text>

      <View className="w-full gap-y-4">
        <TouchableOpacity
          className="bg-primary rounded-xl py-4 items-center"
          onPress={handleLogin}
        >
          <Text className="text-white font-semibold text-base">Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity
          className="border border-primary rounded-xl py-4 items-center"
          onPress={() => router.push("/(auth)/register")}
        >
          <Text className="text-primary font-semibold text-base">
            Create Account
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
