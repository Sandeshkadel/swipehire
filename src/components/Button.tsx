import React from "react";
import { ActivityIndicator, StyleProp, ViewStyle } from "react-native";
import { useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { View } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";
import { hapticLight } from "@/lib/haptics";
import { clsx } from "clsx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success" | "indigo";
export type ButtonSize = "lg" | "md" | "sm";

interface ScalePressableProps {
  onPress: () => void;
  disabled?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
  accessibilityLabel?: string;
  accessibilityRole?: "button" | "link";
}

export function ScalePressable({
  onPress,
  disabled,
  className,
  style,
  children,
  accessibilityLabel,
  accessibilityRole = "button",
}: ScalePressableProps) {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const animated = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));
  return (
    <Animated.Pressable
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPressIn={() => {
        if (!reduced) scale.set(withSpring(0.965, { ...SPRING.snap, mass: 0.35 }));
      }}
      onPressOut={() => {
        if (!reduced) scale.set(withSpring(1, { ...SPRING.snap, mass: 0.35 }));
      }}
      onPress={onPress}
      style={[animated, style]}
      className={clsx(disabled && "opacity-40", className)}
    >
      {children}
    </Animated.Pressable>
  );
}

const SIZES: Record<ButtonSize, string> = {
  lg: "py-4 px-6",
  md: "py-3 px-5",
  sm: "py-2 px-4",
};

const VARIANTS: Record<ButtonVariant, { cls: string; text: string; icon: string }> = {
  primary: { cls: "bg-coral", text: "text-white", icon: "#fff" },
  indigo: { cls: "bg-indigo", text: "text-white", icon: "#fff" },
  danger: { cls: "bg-rose", text: "text-white", icon: "#fff" },
  success: { cls: "bg-mint", text: "text-ink", icon: "#171720" },
  secondary: { cls: "bg-surface border border-line-strong", text: "text-ink", icon: "#5B5FEF" },
  ghost: { cls: "bg-transparent", text: "text-ink-2", icon: "#5A5A6E" },
};

interface PillButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  style?: StyleProp<ViewStyle>;
}

export function PillButton({
  label,
  onPress,
  variant = "primary",
  size = "lg",
  icon,
  disabled,
  loading,
  className = "",
  style,
}: PillButtonProps) {
  const v = VARIANTS[variant];
  return (
    <ScalePressable
      onPress={() => {
        hapticLight();
        onPress();
      }}
      disabled={disabled || loading}
      style={style}
      className={clsx(
        "flex-row items-center justify-center rounded-full",
        SIZES[size],
        v.cls,
        className,
      )}
    >
      {loading ? (
        <ActivityIndicator color={v.text === "text-white" ? "#fff" : "#171720"} />
      ) : (
        <>
          {icon ? (
            <Ionicons name={icon} size={size === "lg" ? 20 : 18} color={v.icon} style={{ marginRight: 8 }} />
          ) : null}
          <Animated.Text className={clsx("text-[15px] font-semibold", v.text)}>{label}</Animated.Text>
        </>
      )}
    </ScalePressable>
  );
}

export function IconButton({
  onPress,
  icon,
  size = 24,
  color,
  className = "",
  label,
  disabled,
  badge,
}: {
  onPress: () => void;
  icon: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  className?: string;
  label?: string;
  disabled?: boolean;
  badge?: boolean;
}) {
  return (
    <ScalePressable
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={label ?? String(icon)}
      className={clsx(
        "relative h-12 w-12 items-center justify-center rounded-full border border-line bg-surface",
        className,
      )}
    >
      <Ionicons name={icon} size={size} color={color ?? "#5B5FEF"} />
      {badge ? <ViewDot /> : null}
    </ScalePressable>
  );
}

function ViewDot() {
  return <View className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full bg-coral" />;
}
