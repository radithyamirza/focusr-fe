import {
  View,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from "react-native";
import { useState } from "react";

interface FormInputProps extends TextInputProps {
  label: string;
  error?: string;
  secureToggle?: boolean;
}

export function FormInput({
  label,
  error,
  secureToggle = false,
  secureTextEntry,
  ...props
}: FormInputProps) {
  const [hidden, setHidden] = useState(secureTextEntry ?? false);

  return (
    <View className="w-full mb-4">
      <Text className="text-text-primary text-sm font-medium mb-1">
        {label}
      </Text>
      <View
        className={`flex-row items-center bg-surface border rounded-xl px-4 ${
          error ? "border-red-500" : "border-[#2A2A2A]"
        }`}
      >
        <TextInput
          className="flex-1 text-text-primary text-base py-3"
          placeholderTextColor="#9A9A9A"
          secureTextEntry={hidden}
          autoCapitalize="none"
          autoCorrect={false}
          {...props}
        />
        {secureToggle && (
          <TouchableOpacity
            onPress={() => setHidden((h) => !h)}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text className="text-text-muted text-sm">
              {hidden ? "Show" : "Hide"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
      {error ? (
        <Text className="text-red-500 text-xs mt-1">{error}</Text>
      ) : null}
    </View>
  );
}
