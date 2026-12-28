import React, { useEffect } from "react";
import { interpolate, interpolateColor, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { Pressable, Text, View } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";

export function Toggle({
  value,
  onChange,
  label,
  subtitle,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  subtitle?: string;
}) {
  const t = useSharedValue(value ? 1 : 0);
  useEffect(() => {
    t.set(withSpring(value ? 1 : 0, SPRING.snap));
  }, [value]);
  const track = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(t.get(), [0, 1], ["rgba(120,120,140,0.28)", "#FF5A5F"]),
  }));
  const knob = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(t.get(), [0, 1], [2, 24]) }],
  }));
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      className="flex-row items-center justify-between py-1"
    >
      {label ? (
        <View className="flex-1 pr-3">
          <Text className="text-[15px] font-semibold text-ink">{label}</Text>
          {subtitle ? <Text className="mt-0.5 text-[12.5px] text-ink-2">{subtitle}</Text> : null}
        </View>
      ) : null}
      <Animated.View className="h-[30px] w-[52px] rounded-full p-0" style={track}>
        <Animated.View className="h-[26px] w-[26px] rounded-full bg-white shadow-card" style={[knob, { marginTop: 2, marginLeft: 0 }]} />
      </Animated.View>
    </Pressable>
  );
}
