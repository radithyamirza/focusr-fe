import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { router } from "expo-router";
import api from "../../lib/api";
import { useAuthStore } from "../../stores/authStore";

const schema = z
  .object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterFormData = z.infer<typeof schema>;

interface FieldErrors {
  [field: string]: string;
}

interface ApiErrorResponse {
  status?: number;
  error?: string;
  message?: string;
  fieldErrors?: FieldErrors;
}

export default function RegisterScreen() {
  const { setAuth } = useAuthStore();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const response = await api.post<{ token: string }>("/api/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      setAuth(response.data.token);
      router.replace("/(app)/");
    } catch (error: unknown) {
      const axiosError = error as {
        response?: { status?: number; data?: ApiErrorResponse };
      };
      const status = axiosError.response?.status;
      const responseData = axiosError.response?.data;

      if (status === 409) {
        setError("email", {
          type: "server",
          message: "This email is already registered",
        });
      } else if (status === 400 && responseData?.fieldErrors) {
        // Map server fieldErrors to React Hook Form
        const fieldErrors = responseData.fieldErrors;
        const validFields: Array<keyof RegisterFormData> = [
          "name",
          "email",
          "password",
          "confirmPassword",
        ];
        (Object.keys(fieldErrors) as Array<keyof RegisterFormData>).forEach(
          (field) => {
            if (validFields.includes(field)) {
              setError(field, {
                type: "server",
                message: fieldErrors[field],
              });
            }
          }
        );
      } else {
        setError("root", {
          type: "server",
          message: "Something went wrong. Please try again.",
        });
      }
    }
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <View className="flex-1 justify-center px-6 py-12">
          <View className="mb-10">
            <Text className="text-4xl font-bold text-gray-900 mb-2">
              Create account
            </Text>
            <Text className="text-base text-gray-500">
              Start your focus journey with Focusr
            </Text>
          </View>

          {/* Name */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-1">
              Full Name
            </Text>
            <Controller
              control={control}
              name="name"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`border rounded-xl px-4 py-3 text-base text-gray-900 bg-gray-50 ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Jane Doe"
                  autoComplete="name"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.name && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.name.message}
              </Text>
            )}
          </View>

          {/* Email */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-1">
              Email
            </Text>
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`border rounded-xl px-4 py-3 text-base text-gray-900 bg-gray-50 ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="you@example.com"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.email && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.email.message}
              </Text>
            )}
          </View>

          {/* Password */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-1">
              Password
            </Text>
            <Controller
              control={control}
              name="password"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`border rounded-xl px-4 py-3 text-base text-gray-900 bg-gray-50 ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Min. 8 characters"
                  secureTextEntry
                  autoComplete="new-password"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.password && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.password.message}
              </Text>
            )}
          </View>

          {/* Confirm Password */}
          <View className="mb-2">
            <Text className="text-sm font-medium text-gray-700 mb-1">
              Confirm Password
            </Text>
            <Controller
              control={control}
              name="confirmPassword"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  className={`border rounded-xl px-4 py-3 text-base text-gray-900 bg-gray-50 ${
                    errors.confirmPassword
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="••••••••"
                  secureTextEntry
                  autoComplete="new-password"
                  onBlur={onBlur}
                  onChangeText={onChange}
                  value={value}
                />
              )}
            />
            {errors.confirmPassword && (
              <Text className="text-red-500 text-xs mt-1">
                {errors.confirmPassword.message}
              </Text>
            )}
          </View>

          {/* Root / generic error */}
          {errors.root && (
            <Text className="text-red-500 text-sm mt-2">
              {errors.root.message}
            </Text>
          )}

          {/* Submit */}
          <TouchableOpacity
            className="rounded-xl py-4 items-center mt-6"
            style={{ backgroundColor: isSubmitting ? "#f8a29a" : "#E85D4A" }}
            onPress={handleSubmit(onSubmit)}
            disabled={isSubmitting}
          >
            <Text className="text-white font-semibold text-base">
              {isSubmitting ? "Creating account…" : "Create Account"}
            </Text>
          </TouchableOpacity>

          {/* Footer link */}
          <View className="flex-row justify-center mt-8">
            <Text className="text-gray-500 text-sm">
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.back()}>
              <Text className="text-sm font-semibold" style={{ color: "#E85D4A" }}>
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
