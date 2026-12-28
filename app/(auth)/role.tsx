import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Field } from "@/components/Field";
import { PillButton, ScalePressable } from "@/components/Button";
import { PasswordStrengthMeter } from "@/components/PasswordStrength";
import { useApp } from "@/store/AppStore";
import { detectIdentity, isValidEmail } from "@/lib/utils";
import { passwordStrength } from "@/lib/password";
import type { Role } from "@/store/types";
import { hapticSuccess } from "@/lib/haptics";
import { clsx } from "clsx";

export default function RoleScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signUp } = useApp();
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role | null>(null);
  const [error, setError] = useState<string | null>(null);

  const strength = passwordStrength(password);

  const submit = () => {
    setError(null);
    if (!role) {
      setError("Choose how you'll use SwipeHire to continue.");
      return;
    }
    if (!detectIdentity(identity)) {
      setError("Enter a valid email or phone number.");
      return;
    }
    if (isValidEmail(identity) && password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (strength.passed.size < 4) {
      setError("Meet at least 4 password rules to continue.");
      return;
    }
    hapticSuccess();
    signUp(role, identity, password);
  };

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingTop: insets.top + 20, paddingHorizontal: 24, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <Pressable
            onPress={() => router.back()}
            className="self-start rounded-full border border-line bg-surface p-2.5"
            accessibilityLabel="Back"
          >
            <Ionicons name="chevron-back" size={20} color="#171720" />
          </Pressable>

          <Text className="mt-6 text-[28px] leading-8 font-extrabold tracking-tight text-ink">
            Create your account
          </Text>
          <Text className="mt-2 text-[14.5px] leading-5 text-ink-2">
            Sign up with your email or phone, then pick a role.
          </Text>

          <View className="mt-6 gap-4">
            <Field
              label="Email or phone"
              value={identity}
              onChangeText={(t) => {
                setIdentity(t);
                setError(null);
              }}
              placeholder="you@example.com"
              autoCapitalize="none"
              autoComplete="email"
            />
            <Field
              label="Password"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setError(null);
              }}
              placeholder="Create a strong password"
              secure
              autoComplete="off"
            />
            <PasswordStrengthMeter password={password} />
          </View>

          <Text className="mt-6 mb-3 text-[13px] font-medium text-ink-2">I'm signing up as aâ€¦</Text>
          <View className="gap-3">
            <ScalePressable
              onPress={() => setRole("seeker")}
              className={clsx(
                "flex-row items-center rounded-3xl border p-5",
                role === "seeker" ? "border-coral bg-coral-soft" : "border-line bg-surface",
              )}
              accessibilityRole="button"
              accessibilityLabel="Job seeker"
            >
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-coral">
                <Ionicons name="person" size={24} color="#fff" />
              </View>
              <View className="ml-4 flex-1">
                <Text className="text-[16px] font-bold text-ink">I'm looking for a job</Text>
                <Text className="mt-0.5 text-[12.5px] leading-4 text-ink-2">
                  Swipe through roles, apply in seconds, chat when you match.
                </Text>
              </View>
              {role === "seeker" ? (
                <Ionicons name="checkmark-circle" size={24} color="#FF5A5F" />
              ) : null}
            </ScalePressable>

            <ScalePressable
              onPress={() => setRole("company")}
              className={clsx(
                "flex-row items-center rounded-3xl border p-5",
                role === "company" ? "border-indigo bg-indigo-soft" : "border-line bg-surface",
              )}
              accessibilityRole="button"
              accessibilityLabel="Employer"
            >
              <View className="h-12 w-12 items-center justify-center rounded-2xl bg-indigo">
                <Ionicons name="business" size={22} color="#fff" />
              </View>
              <View className="ml-4 flex-1">
                <Text className="text-[16px] font-bold text-ink">I'm hiring</Text>
                <Text className="mt-0.5 text-[12.5px] leading-4 text-ink-2">
                  Post vacancies, swipe candidates, build your team.
                </Text>
              </View>
              {role === "company" ? (
                <Ionicons name="checkmark-circle" size={24} color="#5B5FEF" />
              ) : null}
            </ScalePressable>
          </View>

          {error ? <Text className="mt-3 text-[13px] font-medium text-rose">{error}</Text> : null}

          <PillButton
            label="Continue"
            icon="arrow-forward"
            onPress={submit}
            disabled={!role}
            className="mt-6"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
