import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View, Text, Pressable } from "@/tw";
import { hapticLight } from "@/lib/haptics";
import { clsx } from "clsx";

interface TabBarProps {
  tabs: { key: string; label: string; icon: string; activeIcon?: string; badge?: number }[];
  active: string;
  onChange: (key: string) => void;
}

/**
 * Solid footer navigation bar. Attached to the bottom edge, sits in normal
 * document flow (screens render above it), flat surface with a crisp top edge.
 */
export function TabBar({ tabs, active, onChange }: TabBarProps) {
  const insets = useSafeAreaInsets();
  return (
    <View
      className="flex-row border-t border-line bg-surface"
      style={{ paddingBottom: Math.max(insets.bottom, 8), paddingTop: 6 }}
    >
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Pressable
            key={t.key}
            onPress={() => {
              hapticLight();
              onChange(t.key);
            }}
            className="flex-1 items-center justify-center py-1"
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={t.label}
          >
            <View className="relative items-center">
              <View
                className={clsx(
                  "h-8 w-14 items-center justify-center rounded-full",
                  isActive ? "bg-coral-soft" : "bg-transparent",
                )}
              >
                <Ionicons
                  name={(isActive ? t.activeIcon ?? t.icon : t.icon) as any}
                  size={22}
                  color={isActive ? "#FF4D5B" : "#9A9AAC"}
                />
                {t.badge ? (
                  <View className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-coral px-1">
                    <Text className="text-[9px] font-bold text-white">{t.badge > 9 ? "9+" : t.badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text
                className={clsx(
                  "mt-0.5 text-[10px]",
                  isActive ? "font-bold text-ink" : "font-medium text-ink-3",
                )}
              >
                {t.label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
