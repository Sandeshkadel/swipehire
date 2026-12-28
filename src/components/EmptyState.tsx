import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { View, Text } from "@/tw";
import { Animated } from "@/tw/animated";
import { PillButton } from "./Button";

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({ icon, title, subtitle, actionLabel, onAction }: EmptyStateProps) {
  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  React.useEffect(() => {
    scale.set(withSpring(1, { damping: 12, stiffness: 160 }));
    opacity.set(1);
  }, []);
  const style = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ scale: scale.get() }],
  }));
  return (
    <Animated.View className="flex-1 items-center justify-center px-10" style={style}>
      <View className="mb-5 h-20 w-20 items-center justify-center rounded-[26px] border border-line bg-surface">
        <Ionicons name={icon} size={38} color="#FF5A5F" />
      </View>
      <Text className="mb-2 text-center text-[20px] font-bold text-ink">{title}</Text>
      <Text className="mb-6 text-center text-[14px] leading-5 text-ink-2">{subtitle}</Text>
      {actionLabel && onAction ? (
        <PillButton label={actionLabel} onPress={onAction} variant="secondary" size="md" icon="options-outline" />
      ) : null}
    </Animated.View>
  );
}
