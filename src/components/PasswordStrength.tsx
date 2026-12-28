import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { PASSWORD_RULES, passwordStrength } from "@/lib/password";
import { clsx } from "clsx";

const LABELS: Record<string, string> = {
  weak: "Weak",
  fair: "Fair",
  strong: "Strong",
  "very-strong": "Very strong",
};

export function PasswordStrengthMeter({ password }: { password: string }) {
  const { passed, label, color } = passwordStrength(password);
  const hasInput = password.length > 0;
  const passedCount = passed.size;

  return (
    <View className="w-full">
      <View className="mb-2 flex-row gap-1">
        {PASSWORD_RULES.map((r) => (
          <View
            key={r.id}
            className={clsx(
              "h-1 flex-1 rounded-full",
              hasInput && passed.has(r.id) ? "bg-coral" : "bg-hair-strong",
            )}
          />
        ))}
      </View>
      <View className="mb-3 flex-row items-center justify-between">
        <Text className="text-[12px] text-ink-3">
          {hasInput ? (
            <Text className="font-semibold" style={{ color }}>
              {LABELS[label]}
            </Text>
          ) : (
            "Password strength"
          )}
        </Text>
        <Text className="text-[12px] font-medium text-ink-3">{passedCount}/5 rules</Text>
      </View>
      <View className="gap-1.5">
        {PASSWORD_RULES.map((r) => {
          const ok = passed.has(r.id);
          return (
            <View key={r.id} className="flex-row items-center">
              <View
                className={clsx(
                  "mr-2 h-4 w-4 items-center justify-center rounded-full",
                  ok ? "bg-mint" : "bg-hair-strong",
                )}
              >
                <Ionicons name={ok ? "checkmark" : "ellipse-outline"} size={10} color={ok ? "#fff" : "#9696A8"} />
              </View>
              <Text className={clsx("text-[12.5px]", ok ? "font-medium text-ink" : "text-ink-3")}>{r.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}
