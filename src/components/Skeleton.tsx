import React, { useEffect } from "react";
import { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from "react-native-reanimated";
import { View } from "@/tw";
import { Animated } from "@/tw/animated";
import { clsx } from "clsx";

export function Skeleton({ className = "" }: { className?: string }) {
  const opacity = useSharedValue(0.45);
  useEffect(() => {
    opacity.set(withRepeat(withTiming(1, { duration: 800 }), -1, true));
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  return <Animated.View className={clsx("rounded-xl bg-hair-strong", className)} style={style} />;
}

export function CardSkeleton() {
  return (
    <View className="w-full flex-1 overflow-hidden rounded-[26px] border border-line bg-surface p-5">
      <View className="mb-4 flex-row items-center">
        <Skeleton className="h-10 w-10 rounded-xl" />
        <View className="ml-3 flex-1">
          <Skeleton className="mb-2 h-3 w-32" />
          <Skeleton className="h-2.5 w-20" />
        </View>
        <Skeleton className="h-8 w-16 rounded-full" />
      </View>
      <Skeleton className="mb-3 h-7 w-3/4" />
      <Skeleton className="mb-2 h-3 w-full" />
      <Skeleton className="mb-2 h-3 w-11/12" />
      <Skeleton className="mb-4 h-3 w-2/3" />
      <View className="mt-auto flex-row flex-wrap gap-2">
        <Skeleton className="h-7 w-20 rounded-full" />
        <Skeleton className="h-7 w-16 rounded-full" />
        <Skeleton className="h-7 w-24 rounded-full" />
      </View>
      <View className="mt-5 flex-row items-center justify-between">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-4 w-24" />
      </View>
    </View>
  );
}
