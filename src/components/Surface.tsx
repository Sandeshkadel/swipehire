import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { View } from "@/tw";
import { RADIUS } from "@/theme/tokens";
import { clsx } from "clsx";

interface SurfaceProps {
  children: React.ReactNode;
  className?: string;
  style?: StyleProp<ViewStyle>;
  radius?: number;
  elevated?: boolean;
}

/**
 * Solid surface card — the flat replacement for the old glass panels.
 * Rounded, crisp border, optional layered shadow. No translucency, no blur.
 */
export function Surface({ children, className = "", style, radius = RADIUS.card, elevated = false }: SurfaceProps) {
  return (
    <View
      className={clsx(
        "border border-line bg-surface",
        elevated ? "shadow-card" : "",
        className,
      )}
      style={[{ borderRadius: radius }, style]}
    >
      {children}
    </View>
  );
}

export function SheetHeader({ children }: { children: React.ReactNode }) {
  return (
    <View className="relative px-6 pt-3 pb-4">
      <View className="mb-4 h-1 w-10 self-center rounded-full bg-line-strong" />
      {children}
    </View>
  );
}
