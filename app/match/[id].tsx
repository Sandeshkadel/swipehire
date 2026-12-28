import React, { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { interpolate, useAnimatedStyle, useSharedValue, withDelay, withRepeat, withSpring, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { Animated } from "@/tw/animated";
import { Avatar, CompanyLogo } from "@/components/Avatar";
import { PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { hapticSuccess } from "@/lib/haptics";
import { COLORS } from "@/theme/tokens";

export default function Match() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { state, currentUser, clearPendingMatch } = useApp();
  const me = currentUser;

  const app = state.applications.find((a) => a.id === params.id);
  const job = app ? state.jobs.find((j) => j.id === app.jobId) : null;
  const isSeeker = me?.role === "seeker";
  const company = app ? state.users[app.companyId] : null;
  const candidate = app ? state.candidates[app.seekerId] : null;

  const heart = useSharedValue(0);
  const ring1 = useSharedValue(0);
  const ring2 = useSharedValue(0);
  const ring3 = useSharedValue(0);

  useEffect(() => {
    hapticSuccess();
    heart.set(withSpring(1, { damping: 9, stiffness: 120 }));
    ring1.set(withDelay(120, withTiming(1, { duration: 700 })));
    ring2.set(withDelay(280, withTiming(1, { duration: 800 })));
    ring3.set(withDelay(440, withTiming(1, { duration: 900 })));
  }, []);

  const heartStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: interpolate(heart.get(), [0, 0.7, 1], [0, 1.25, 1]) },
      { rotate: `${interpolate(heart.get(), [0, 1], [-14, 0])}deg` },
    ],
  }));
  const ringStyle = (v: typeof ring1) =>
    useAnimatedStyle(() => ({
      opacity: 1 - v.get(),
      transform: [{ scale: interpolate(v.get(), [0, 1], [0.6, 2.4]) }],
    }));

  const nameA = isSeeker ? (company?.company?.name ?? "Company") : (candidate?.name ?? "Applicant");
  const nameB = isSeeker ? (candidate?.name ?? "Candidate") : (company?.company?.name ?? "Company");

  const startChat = () => {
    router.replace(`/chat/${params.id}`);
    setTimeout(() => clearPendingMatch(), 250);
  };

  const keepBrowsing = () => {
    clearPendingMatch();
  };

  return (
    <View className="flex-1 items-center justify-center bg-bg px-8">
      <View className="absolute inset-0 overflow-hidden">
        <View className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-blob-coral" />
        <View className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full bg-blob-indigo" />
      </View>

      <View className="items-center">
        <View className="h-40 w-40 items-center justify-center">
          <Animated.View
            className="absolute h-24 w-24 rounded-full border-2 border-coral/40"
            style={ringStyle(ring1)}
          />
          <Animated.View
            className="absolute h-24 w-24 rounded-full border-2 border-indigo/40"
            style={ringStyle(ring2)}
          />
          <Animated.View
            className="absolute h-24 w-24 rounded-full border-2 border-mint/40"
            style={ringStyle(ring3)}
          />
          <Animated.View className="h-24 w-24 items-center justify-center rounded-full bg-coral shadow-card" style={heartStyle}>
            <Ionicons name="heart" size={44} color="#fff" />
          </Animated.View>
        </View>

        <Text className="mt-6 text-center text-[34px] font-black tracking-tight text-ink">
          It's a match!
        </Text>
        <Text className="mt-1 text-center text-[14px] text-ink-2">
          You and {nameB} are into each other.
        </Text>

        <View className="mt-8 w-full flex-row items-center justify-center gap-4">
          <View className="items-center">
            {isSeeker ? (
              <CompanyLogo name={nameA} size={64} />
            ) : (
              <Avatar name={nameA} size={64} />
            )}
            <Text className="mt-2 max-w-[130px] text-center text-[12px] font-bold text-ink" numberOfLines={2}>
              {nameA}
            </Text>
          </View>
          <View className="mb-8 h-8 w-8 items-center justify-center rounded-full bg-surface" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
            <Ionicons name="heart" size={12} color={COLORS.coral} />
          </View>
          <View className="items-center">
            {isSeeker ? (
              <Avatar name={nameB} size={64} />
            ) : (
              <CompanyLogo name={nameB} size={64} />
            )}
            <Text className="mt-2 max-w-[130px] text-center text-[12px] font-bold text-ink" numberOfLines={2}>
              {nameB}
            </Text>
          </View>
        </View>

        {job ? (
          <View className="mt-4 rounded-full bg-surface px-4 py-1.5" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
            <Text className="text-[12.5px] font-semibold text-ink-2">Matched on Â· {job.title}</Text>
          </View>
        ) : null}
      </View>

      <View className="mt-10 w-full gap-3" style={{ paddingBottom: insets.bottom + 12 }}>
        <PillButton label="Start chatting" variant="primary" icon="chatbubble-ellipses" onPress={startChat} />
        <PillButton label="Keep browsing" variant="secondary" onPress={keepBrowsing} />
      </View>
    </View>
  );
}
