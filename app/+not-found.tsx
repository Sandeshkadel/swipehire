import React from "react";
import { Link } from "expo-router";
import { View, Text } from "@/tw";

export default function NotFound() {
  return (
    <View className="flex-1 items-center justify-center bg-bg px-10">
      <Text className="text-[40px] font-black text-ink">404</Text>
      <Text className="mt-2 text-center text-[15px] text-ink-2">This page took a wrong turn.</Text>
      <Link href="/" className="mt-6 rounded-full bg-coral px-6 py-3">
        <Text className="text-[14px] font-semibold text-white">Back home</Text>
      </Link>
    </View>
  );
}
