import React, { useRef, useState } from "react";
import { KeyboardTypeOptions, Platform, TextInput as RNTextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { View, Text, TextInput, Pressable } from "@/tw";
import { Animated } from "@/tw/animated";
import { clsx } from "clsx";
import { RADIUS } from "@/theme/tokens";

interface FieldProps {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  secure?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  error?: string | null;
  info?: string | null;
  right?: React.ReactNode;
  multiline?: boolean;
  onBlur?: () => void;
  disabled?: boolean;
  maxLength?: number;
  autoComplete?: "email" | "password" | "off";
  inputRef?: React.RefObject<RNTextInput | null>;
}

export function Field({
  label,
  value,
  onChangeText,
  placeholder,
  secure,
  keyboardType,
  autoCapitalize = "none",
  error,
  info,
  right,
  multiline,
  onBlur,
  disabled,
  maxLength,
  autoComplete,
  inputRef,
}: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(secure ?? false);
  const borderCls = error
    ? "border-rose"
    : info
      ? "border-amber"
      : focused
        ? "border-indigo"
        : "border-line";
  return (
    <View className="w-full">
      {label ? (
        <Text className="mb-1.5 px-1 text-[13px] font-medium text-ink-2">{label}</Text>
      ) : null}
      <View
        className={clsx(
          "flex-row items-center rounded-[18px] border bg-surface px-4",
          borderCls,
          multiline ? "py-3" : "py-0",
          disabled && "opacity-50",
        )}
        style={{ minHeight: multiline ? 96 : 54 }}
      >
        <TextInput
          ref={inputRef}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderClassName="text-ink-3"
          secureTextEntry={hidden}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          editable={!disabled}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          multiline={multiline}
          maxLength={maxLength}
          autoComplete={autoComplete}
          className="flex-1 py-3.5 text-[15px] text-ink"
          style={{ outlineWidth: 0 }}
        />
        {right ? right : null}
        {secure ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
            onPress={() => setHidden((h) => !h)}
            className="ml-2 p-1"
          >
            <Ionicons name={hidden ? "eye-outline" : "eye-off-outline"} size={22} color="#5A5A6E" />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <AnimatedMessage className="text-rose" icon="alert-circle-outline" text={error} />
      ) : info ? (
        <AnimatedMessage className="text-amber" icon="information-circle-outline" text={info} />
      ) : null}
    </View>
  );
}

function AnimatedMessage({ className, icon, text }: { className: string; icon: string; text: string }) {
  const op = useSharedValue(0);
  const tx = useSharedValue(-4);
  React.useEffect(() => {
    op.set(withTiming(1, { duration: 180 }));
    tx.set(withSpring(0, { damping: 18, stiffness: 260 }));
  }, []);
  const animatedStyle = useAnimatedStyle(() => ({ opacity: op.get(), transform: [{ translateY: tx.get() }] }));
  return (
    <Animated.View className="mt-1.5 flex-row items-center gap-1 px-1" style={animatedStyle}>
      <Ionicons name={icon as any} size={14} color={className.includes("rose") ? "#FF6B7A" : "#F5A623"} />
      <Animated.Text className={clsx("flex-1 text-[12.5px]", className)}>{text}</Animated.Text>
    </Animated.View>
  );
}
