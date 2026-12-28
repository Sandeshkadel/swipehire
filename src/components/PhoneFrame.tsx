import React from "react";
import { Platform, useWindowDimensions } from "react-native";
import { View } from "@/tw";

export function PhoneFrame({ children }: { children: React.ReactNode }) {
  const { width } = useWindowDimensions();
  if (Platform.OS !== "web") {
    return <View className="flex-1">{children}</View>;
  }
  return (
    <View
      className="flex-1"
      style={{ width: "100%", maxWidth: 430, alignSelf: "center" }}
    >
      {children}
    </View>
  );
}

export function useCanvasWidth() {
  const { width } = useWindowDimensions();
  return Platform.OS === "web" ? Math.min(width, 430) : width;
}
