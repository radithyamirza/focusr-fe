import { View, Text } from "react-native";

export default function TasksScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Text className="text-text-primary text-2xl font-bold">Tasks</Text>
      <Text className="text-text-muted text-base mt-2">
        Your task board will appear here.
      </Text>
    </View>
  );
}
