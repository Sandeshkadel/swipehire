import React from "react";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Avatar } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { useApp } from "@/store/AppStore";

export default function CompanyHires() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state } = useApp();
  const meId = state.session?.userId;

  const hires = state.applications
    .filter((a) => a.companyId === meId && a.status === "shortlisted")
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1" style={{ paddingTop: insets.top + 12 }}>
        <Text className="px-6 text-[26px] font-extrabold tracking-tight text-ink">Hires</Text>
        <Text className="mt-1 px-6 text-[13.5px] text-ink-2">
          Candidates you shortlisted â€” message them before another business does.
        </Text>

        <FlatList
          data={hires}
          keyExtractor={(a) => a.id}
          contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 12 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="heart-outline"
              title="No hires yet"
              subtitle="Swipe right on candidates in the deck to shortlist them here."
            />
          }
          renderItem={({ item }) => {
            const job = state.jobs.find((j) => j.id === item.jobId);
            const candidate = state.candidates[item.seekerId];
            if (!job || !candidate) return null;
            return (
              <Pressable
                className="rounded-[26px] border border-line bg-surface p-5"
                onPress={() => router.push(`/chat/${item.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`Chat with ${candidate.name}`}
              >
                <View className="flex-row items-center">
                  <Avatar name={candidate.name} size={48} />
                  <View className="ml-3 flex-1">
                    <View className="flex-row items-center justify-between">
                      <Text className="flex-1 text-[15px] font-bold text-ink" numberOfLines={1}>
                        {candidate.name}
                      </Text>
                      <Tag label="Hired" tone="mint" />
                    </View>
                    <Text className="mt-0.5 text-[12.5px] text-ink-2" numberOfLines={1}>
                      {candidate.headline}
                    </Text>
                    <Text className="mt-1 text-[11.5px] font-semibold text-indigo-deep" numberOfLines={1}>
                      {job.title}
                    </Text>
                  </View>
                </View>
                <View className="mt-3 flex-row items-center justify-between border-t border-line pt-3">
                  <Text className="text-[12px] text-ink-3">Resume score {candidate.resumeScore}</Text>
                  <View className="flex-row items-center gap-1">
                    <Text className="text-[13px] font-bold text-indigo-deep">Open chat</Text>
                    <Ionicons name="chevron-forward" size={15} color="#5B5FEF" />
                  </View>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    </View>
  );
}
