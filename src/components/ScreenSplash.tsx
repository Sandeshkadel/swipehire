import React from "react";
import { View, Text } from "@/tw";
import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator } from "react-native";

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <View className="flex-row items-center">
      <View
        className="mr-2.5 items-center justify-center rounded-2xl"
        style={{ width: size, height: size, backgroundColor: "#FF5A5F", borderRadius: size * 0.32 }}
      >
        <Ionicons name="swap-horizontal" size={size * 0.58} color="#fff" />
      </View>
      <Text className="text-[20px] font-black tracking-tight text-ink">
        Swipe<Text className="text-coral">Hire</Text>
      </Text>
    </View>
  );
}

export function ScreenSplash() {
  return (
    <View className="flex-1 items-center justify-center bg-bg">
      <Logo size={42} />
      <ActivityIndicator color="#FF5A5F" style={{ marginTop: 24 }} />
    </View>
  );
}
