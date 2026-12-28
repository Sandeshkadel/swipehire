import React from "react";
import { useEffect } from "react";
import { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring, withTiming, withRepeat } from "react-native-reanimated";
import { View, Text } from "@/tw";
import { Animated } from "@/tw/animated";
import { clsx } from "clsx";
import { SPRING } from "@/theme/tokens";

export function SegmentedProgress({ total, current }: { total: number; current: number }) {
  return (
    <View className="w-full flex-row gap-1.5">
      {Array.from({ length: total }).map((_, i) => (
        <Segment key={i} state={i < current ? "done" : i === current ? "active" : "todo"} />
      ))}
    </View>
  );
}

function Segment({ state }: { state: "done" | "active" | "todo" }) {
  const reduced = useReducedMotion();
  const opacity = useSharedValue(state === "active" ? 0.6 : 1);
  useEffect(() => {
    if (state === "active" && !reduced) {
      opacity.set(withRepeat(withTiming(1, { duration: 700 }), -1, true));
    } else {
      opacity.set(1);
    }
  }, [state]);
  const style = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  return (
    <Animated.View
      style={style}
      className={clsx(
        "h-1.5 flex-1 rounded-full",
        state === "done" && "bg-coral",
        state === "active" && "bg-indigo",
        state === "todo" && "bg-hair-strong",
      )}
    />
  );
}

export function StepBadge({ step, total }: { step: number; total: number }) {
  return (
    <View className="flex-row items-center gap-2">
      <View className="rounded-full bg-indigo px-3 py-1">
        <Text className="text-[12px] font-bold text-white">
          {step} / {total}
        </Text>
      </View>
      <Text className="text-[13px] font-medium text-ink-2">Step {step} of {total}</Text>
    </View>
  );
}

void withSpring;
