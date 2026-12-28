import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "@/tw";
import { ScalePressable } from "./Button";
import { clsx } from "clsx";

interface ChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  className?: string;
  disabled?: boolean;
}

export function Chip({ label, selected, onPress, icon, className, disabled }: ChipProps) {
  return (
    <ScalePressable
      onPress={onPress ?? (() => {})}
      disabled={disabled}
      className={clsx(
        "flex-row items-center rounded-full px-3.5 py-2",
        selected ? "bg-coral" : "border border-line bg-surface",
        disabled && "opacity-50",
        className,
      )}
    >
      {icon ? (
        <Ionicons name={icon} size={15} color={selected ? "#fff" : "#5A5A6E"} style={{ marginRight: 6 }} />
      ) : null}
      <Text className={clsx("text-[13px] font-medium", selected ? "text-white" : "text-ink")}>{label}</Text>
    </ScalePressable>
  );
}

export function Tag({ label, className = "", tone = "default" }: { label: string; className?: string; tone?: "default" | "coral" | "indigo" | "mint" }) {
  const tones: Record<string, string> = {
    default: "bg-surface border border-line text-ink-2",
    coral: "bg-coral-soft text-coral-deep",
    indigo: "bg-indigo-soft text-indigo-deep",
    mint: "bg-mint-soft text-[#1b9a6b]",
  };
  return (
    <View className={clsx("rounded-full px-2.5 py-1", tones[tone], className)}>
      <Text className="text-[11px] font-semibold">{label}</Text>
    </View>
  );
}
