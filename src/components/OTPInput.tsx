import React, { useRef, useState } from "react";
import { TextInput as RNTextInput } from "react-native";
import { TextInput, Pressable, View, Text } from "@/tw";
import { clsx } from "clsx";

interface OTPInputProps {
  length?: number;
  value: string;
  onChange: (v: string) => void;
  onComplete?: (v: string) => void;
  error?: boolean;
  testCode?: string;
}

export function OTPInput({ length = 6, value, onChange, onComplete, error, testCode }: OTPInputProps) {
  const ref = useRef<RNTextInput | null>(null);
  const [focused, setFocused] = useState(false);
  const digits = value.split("");

  return (
    <View className="w-full">
      <Pressable
        onPress={() => ref.current?.focus()}
        className="w-full flex-row justify-between"
        accessibilityLabel="OTP code input"
      >
        {Array.from({ length }).map((_, i) => {
          const isActive = focused && i === digits.length;
          return (
            <View
              key={i}
              className={clsx(
                "h-14 w-[48px] items-center justify-center rounded-2xl border bg-surface",
                error ? "border-rose" : isActive ? "border-indigo" : "border-line",
                isActive && "border-[2px]",
              )}
            >
              <Text className="text-[20px] font-bold text-ink">{digits[i] ?? ""}</Text>
            </View>
          );
        })}
        <TextInput
          ref={ref}
          value={value}
          onChangeText={(t) => {
            const clean = t.replace(/\D/g, "").slice(0, length);
            onChange(clean);
            if (clean.length === length) onComplete?.(clean);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          keyboardType="number-pad"
          maxLength={length}
          className="absolute h-0 w-0 opacity-0"
          style={{ opacity: 0, height: 1, width: 1 }}
        />
      </Pressable>
      {testCode ? (
        <Text className="mt-3 text-center text-[12.5px] text-ink-3">
          Demo code: <Text className="font-bold text-indigo-deep">{testCode}</Text>
        </Text>
      ) : null}
    </View>
  );
}
