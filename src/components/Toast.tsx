import React, { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";
import type { IconName } from "@/store/types";

export function ToastHost({ toast }: { toast: { id: string; text: string; icon?: IconName } | null }) {
  const insets = useSafeAreaInsets();
  const y = useSharedValue(120);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (toast) {
      y.set(withSpring(0, SPRING.toast));
      opacity.set(1);
    } else {
      y.set(withSpring(120, SPRING.toast));
      opacity.set(0);
    }
  }, [toast?.id]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateY: y.get() }],
    opacity: opacity.get(),
  }));

  if (!toast) return null;

  return (
    <Animated.View
      className="absolute left-4 right-4 items-center"
      style={[{ bottom: insets.bottom + 96 }, style]}
      pointerEvents="none"
    >
      <View className="flex-row items-center rounded-full border border-line bg-surface-strong px-5 py-3 shadow-card">
        <View className="mr-2 h-6 w-6 items-center justify-center rounded-full bg-coral">
          <Ionicons name={toast.icon ?? "checkmark"} size={13} color="#fff" />
        </View>
        <Text className="max-w-[280px] text-[13.5px] font-semibold text-ink">{toast.text}</Text>
      </View>
    </Animated.View>
  );
}
