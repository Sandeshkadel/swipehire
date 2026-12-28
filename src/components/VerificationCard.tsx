import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { PillButton } from "@/components/Button";
import type { VerificationStatus } from "@/store/types";

interface VerificationCardProps {
  status: VerificationStatus;
  onStart: () => void;
  summary: string;
  ctaLabel?: string;
}

export function VerificationCard({ status, onStart, summary, ctaLabel = "Verify now" }: VerificationCardProps) {
  if (status === "verified") {
    return (
      <View className="flex-row items-center rounded-3xl border border-mint/30 bg-mint-soft px-5 py-4">
        <View className="flex h-11 w-11 items-center justify-center rounded-full bg-mint">
          <Ionicons name="shield-checkmark" size={22} color="#fff" />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-[14.5px] font-bold text-ink">Verified</Text>
          <Text className="mt-0.5 text-[12.5px] leading-4 text-ink-2">{summary}</Text>
        </View>
      </View>
    );
  }
  if (status === "pending") {
    return (
      <View className="flex-row items-center rounded-3xl border border-indigo/25 bg-indigo-soft px-5 py-4">
        <View className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo">
          <Ionicons name="hourglass-outline" size={20} color="#fff" />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-[14.5px] font-bold text-ink">Verification submitted</Text>
          <Text className="mt-0.5 text-[12.5px] leading-4 text-ink-2">
            Our team reviews within ~24 hrs. You can still browse in the meantime.
          </Text>
        </View>
      </View>
    );
  }
  return (
    <View className="rounded-3xl border border-coral/25 bg-coral-soft px-5 py-4">
      <View className="flex-row items-center">
        <View className="flex h-11 w-11 items-center justify-center rounded-full bg-coral">
          <Ionicons name="shield-checkmark-outline" size={22} color="#fff" />
        </View>
        <View className="ml-3 flex-1">
          <Text className="text-[14.5px] font-bold text-ink">Verify to unlock</Text>
          <Text className="mt-0.5 text-[12.5px] leading-4 text-ink-2">{summary}</Text>
        </View>
      </View>
      <PillButton label={ctaLabel} onPress={onStart} size="md" icon="shield-checkmark" className="mt-4" />
    </View>
  );
}
