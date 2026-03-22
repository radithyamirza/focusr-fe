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

const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const { setAuth } = useAuthStore();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    const { name, email, password } = values;
    try {
      const { data } = await api.post<{ token: string }>(
        "/api/auth/register",
        { name, email, password }
      );
      await setAuth(data.token);
      router.replace("/(app)");
    } catch (err) {
      if (!axios.isAxiosError(err)) {
        setError("root", { message: "Something went wrong. Please try again." });
        return;
      }

      const status = err.response?.status;
      const body = err.response?.data;

      if (status === 409) {
        setError("email", { message: "This email is already registered" });
      } else if (status === 400 && body?.fieldErrors) {
        const fieldErrors = body.fieldErrors as Record<string, string>;
        (
          Object.entries(fieldErrors) as [
            keyof RegisterFormValues,
            string,
          ][]
        ).forEach(([field, message]) => {
          setError(field, { message });
        });
      } else {
        setError("root", { message: "Something went wrong. Please try again." });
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
            Create Account
          </Text>
          <Text className="text-text-muted text-base mb-10">
            Join Focusr and start your first session.
          </Text>

          <View className="w-full">
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  label="Name"
                  placeholder="Your name"
                  textContentType="name"
                  autoCapitalize="words"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.name?.message}
                />
              )}
            />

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
                  placeholder="Min. 8 characters"
                  secureTextEntry
                  secureToggle
                  textContentType="newPassword"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.password?.message}
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <FormInput
                  label="Confirm Password"
                  placeholder="Repeat your password"
                  secureTextEntry
                  secureToggle
                  textContentType="newPassword"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={errors.confirmPassword?.message}
                />
              )}
            />

            {errors.root?.message ? (
              <Text className="text-red-500 text-sm mb-4 text-center">
                {errors.root.message}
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
                  Create Account
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              className="border border-primary rounded-xl py-4 items-center"
              onPress={() => router.back()}
              disabled={isSubmitting}
            >
              <Text className="text-primary font-semibold text-base">
                Back to Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
