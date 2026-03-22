import { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";

import api from "@/lib/api";
import { useAuthStore } from "@/stores/authStore";
import { FormInput } from "@/components/FormInput";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const { setAuth } = useAuthStore();
  const [rootError, setRootError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setRootError(null);
    try {
      const { data } = await api.post<{ token: string }>(
        "/api/auth/login",
        values
      );
      await setAuth(data.token);
      router.replace("/(app)");
    } catch (err) {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        setRootError("Invalid email or password");
      } else {
        setRootError("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 items-center justify-center px-6 py-12">
          <Text className="text-text-primary text-3xl font-bold mb-2">
            Focusr
          </Text>
          <Text className="text-text-muted text-base mb-10">
            Stay focused. Get things done.
          </Text>

          <View className="w-full">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  label="Email"
                  placeholder="you@example.com"
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.email?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  label="Password"
                  placeholder="••••••••"
                  secureTextEntry
                  secureToggle
                  textContentType="password"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />

            {rootError ? (
              <Text className="text-red-500 text-sm mb-4 text-center">
                {rootError}
              </Text>
            ) : null}

            <TouchableOpacity
              className="bg-primary rounded-xl py-4 items-center mb-4"
              onPress={handleSubmit(onSubmit)}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-white font-semibold text-base">
                  Sign In
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="border border-primary rounded-xl py-4 items-center"
              onPress={() => router.push("/(auth)/register")}
              disabled={isSubmitting}
            >
              <Text className="text-primary font-semibold text-base">
                Create Account
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
