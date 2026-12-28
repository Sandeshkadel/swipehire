import React from "react";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { CompanyLogo } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { EmptyState } from "@/components/EmptyState";
import { useApp } from "@/store/AppStore";
import { jobSalary } from "@/lib/jobs";
import { timeAgo } from "@/lib/utils";

export default function SeekerMatches() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state } = useApp();
  const meId = state.session?.userId;

  const matches = state.applications
    .filter((a) => a.seekerId === meId && a.status === "shortlisted")
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1" style={{ paddingTop: insets.top + 12 }}>
        <Text className="px-6 text-[26px] font-extrabold tracking-tight text-ink">Matches</Text>
        <Text className="mt-1 px-6 text-[13.5px] text-ink-2">
          Companies who shortlisted you â€” reply to keep the conversation moving.
        </Text>

        <FlatList
          data={matches}
          keyExtractor={(a) => a.id}
          contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 12 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="heart-outline"
              title="No matches yet"
              subtitle="When a company shortlists your application, they'll appear here. Keep swiping!"
            />
          }
          renderItem={({ item }) => {
            const job = state.jobs.find((j) => j.id === item.jobId);
            const company = job ? state.users[job.companyId] : null;
            if (!job || !company) return null;
            return (
              <Pressable
                className="rounded-[26px] border border-line bg-surface p-5"
                onPress={() => router.push(`/chat/${item.id}`)}
                accessibilityRole="button"
                accessibilityLabel={`Chat with ${company.company?.name}`}
              >
                <View className="flex-row items-center">
                  <CompanyLogo name={company.company?.name ?? "Company"} size={46} />
                  <View className="ml-3 flex-1">
                    <View className="flex-row items-center gap-2">
                      <Text className="flex-1 text-[15px] font-bold text-ink" numberOfLines={1}>
                        {company.company?.name}
                      </Text>
                      <Tag label="Matched" tone="mint" />
                    </View>
                    <Text className="mt-0.5 text-[13px] text-ink-2" numberOfLines={1}>
                      {job.title} Â· {jobSalary(job)}
                    </Text>
                  </View>
                </View>
                <View className="mt-4 flex-row items-center justify-between border-t border-line pt-3">
                  <Text className="text-[12px] text-ink-3">Matched {timeAgo(item.updatedAt)}</Text>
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
