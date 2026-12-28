import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { View } from "@/tw";
import { useTheme } from "@/theme/useTheme";

/**
 * Flat, static backdrop. A soft tinted wash at the top keeps the screens from
 * feeling flat and empty without any liquid-blob or glass effects.
 */
export function GradientBackdrop() {
  const { scheme } = useTheme();
  const light = scheme !== "dark";
  return (
    <View className="absolute inset-0 overflow-hidden" pointerEvents="none">
      <LinearGradient
        colors={
          light
            ? ["rgba(255, 77, 91, 0.06)", "rgba(255, 77, 91, 0)", "rgba(91, 95, 239, 0.04)", "rgba(91, 95, 239, 0)"]
            : ["rgba(255, 77, 91, 0.05)", "rgba(255, 77, 91, 0)", "rgba(91, 95, 239, 0.04)", "rgba(91, 95, 239, 0)"]
        }
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        locations={[0, 0.35, 0.7, 1]}
        style={{ flex: 1 }}
      />
    </View>
  );
}
