import { View, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

export default function RegisterScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center px-6">
      <Text className="text-text-primary text-3xl font-bold mb-2">
        Create Account
      </Text>
      <Text className="text-text-muted text-base mb-10">
        Join Focusr and start your first session.
      </Text>

      <View className="w-full gap-y-4">
        <TouchableOpacity
          className="bg-primary rounded-xl py-4 items-center"
          onPress={() => router.back()}
        >
          <Text className="text-white font-semibold text-base">
            Back to Login
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
