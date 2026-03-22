import { View, Text } from "react-native";

export default function StatsScreen() {
  return (
    <View className="flex-1 bg-background items-center justify-center">
      <Text className="text-text-primary text-2xl font-bold">Stats</Text>
      <Text className="text-text-muted text-base mt-2">
        Your productivity stats will appear here.
      </Text>
    </View>
  );
}
