import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { View, Text } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Logo } from "@/components/ScreenSplash";
import { Field } from "@/components/Field";
import { PillButton } from "@/components/Button";
import { Surface } from "@/components/Surface";
import { useApp } from "@/store/AppStore";
import { DEMO_PASSWORD, DEMO_SEEKER_EMAIL, DEMO_COMPANY_EMAIL } from "@/store/seed";
import { hapticMedium, hapticSuccess } from "@/lib/haptics";

export default function SignInScreen() {
  const insets = useSafeAreaInsets();
  const { signIn } = useApp();
  const router = useRouter();
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = () => {
    setError(null);
    setLoading(true);
    setTimeout(() => {
      const res = signIn(identity, password);
      setLoading(false);
      if (!res.ok) {
        hapticMedium();
        setError(
          res.reason === "no-account"
            ? "No account found with those details."
            : res.reason === "wrong-password"
              ? "Incorrect password. Try again."
              : "Enter a valid email or phone number.",
        );
        return;
      }
      hapticSuccess();
    }, 450);
  };

  const fillDemo = (kind: "seeker" | "company") => {
    setIdentity(kind === "seeker" ? DEMO_SEEKER_EMAIL : DEMO_COMPANY_EMAIL);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingTop: insets.top + 44, paddingHorizontal: 24, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <Logo size={40} />
          <Text className="mt-10 text-[32px] leading-9 font-extrabold tracking-tight text-ink">
            Welcome back.
          </Text>
          <Text className="mt-2 text-[15px] leading-5 text-ink-2">
            Swipe toward your next job — or your next great hire.
          </Text>

          <View className="mt-8 gap-4">
            <Field
              label="Email or phone"
              value={identity}
              onChangeText={(t) => {
                setIdentity(t);
                setError(null);
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              error={error && identity.includes("@") === false ? null : null}
            />
            <Field
              label="Password"
              value={password}
              onChangeText={(t) => {
                setPassword(t);
                setError(null);
              }}
              placeholder="Your password"
              secure
              autoComplete="password"
            />
            {error ? (
              <Text className="text-[13px] font-medium text-rose">{error}</Text>
            ) : null}
            <PillButton
              label="Sign in"
              icon="log-in-outline"
              onPress={submit}
              loading={loading}
              disabled={!identity || !password}
              className="mt-2"
            />
            <PillButton
              label="Create an account"
              variant="secondary"
              icon="person-add-outline"
              onPress={() => router.push("/role")}
            />
          </View>

          <Surface className="mt-8 p-4" radius={20}>
            <Text className="text-[13px] font-bold text-ink">Try the demo accounts</Text>
            <Text className="mt-1 text-[12.5px] leading-4 text-ink-2">
              No sign-up needed — one tap fills the credentials.
            </Text>
            <View className="mt-3 flex-row gap-2">
              <PillButton
                label="Job seeker"
                variant="indigo"
                size="sm"
                icon="person-outline"
                onPress={() => fillDemo("seeker")}
                className="flex-1"
              />
              <PillButton
                label="Employer"
                variant="secondary"
                size="sm"
                icon="business-outline"
                onPress={() => fillDemo("company")}
                className="flex-1"
              />
            </View>
            <Text className="mt-3 text-[11.5px] text-ink-3">
              Password for both: {DEMO_PASSWORD}
            </Text>
          </Surface>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
