import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";
import { useAuthStore } from "../../stores/authStore";

export default function HomeScreen() {
  const { clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    router.replace("/(auth)/login");
  };

  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      <Text className="text-4xl font-bold text-gray-900 mb-2">🍅 Focusr</Text>
      <Text className="text-base text-gray-500 mb-12">
        Your Pomodoro timer is ready
      </Text>
      <TouchableOpacity
        className="px-8 py-3 rounded-xl"
        style={{ backgroundColor: "#E85D4A" }}
        onPress={handleLogout}
      >
        <Text className="text-white font-semibold text-base">Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}
