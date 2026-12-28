import React from "react";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Avatar } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { PillButton } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { useApp } from "@/store/AppStore";
import { timeAgo } from "@/lib/utils";
import type { Application } from "@/store/types";

export default function CompanyApplicants() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state, shortlist, rejectCandidate, showToast } = useApp();
  const meId = state.session?.userId;

  const applicants = state.applications
    .filter(
      (a) =>
        a.companyId === meId &&
        a.status !== "notSelected" &&
        a.status !== "shortlisted",
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const renderRow = (a: Application) => {
    const job = state.jobs.find((j) => j.id === a.jobId);
    const candidate = state.candidates[a.seekerId] ?? {
      id: a.seekerId,
      name: "New applicant",
      headline: "Seeker profile",
      skills: [],
      bio: "",
      yearsExp: 0,
      resumeScore: 0,
      experience: [],
      education: [],
    };
    if (!job) return null;
    const isDraftShortlist = a.shortlistDraft;
    return (
      <View key={a.id} className="rounded-[26px] border border-line bg-surface p-5">
        <View className="flex-row items-center">
          <Avatar name={candidate.name} size={46} />
          <View className="ml-3 flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="flex-1 text-[15px] font-bold text-ink" numberOfLines={1}>{candidate.name}</Text>
              {isDraftShortlist ? (
                <Tag label="Awaiting verify" tone="coral" />
              ) : (
                <Tag label="Applied" tone="indigo" />
              )}
            </View>
            <Text className="mt-0.5 text-[12.5px] text-ink-2" numberOfLines={1}>{candidate.headline}</Text>
            <Pressable onPress={() => router.push(`/vacancy/${job.id}`)}>
              <Text className="mt-1 text-[11.5px] font-semibold text-indigo-deep" numberOfLines={1}>
                {job.title} Â· {timeAgo(a.createdAt)}
              </Text>
            </Pressable>
          </View>
        </View>
        <View className="mt-4 flex-row gap-2">
          <PillButton
            label={isDraftShortlist ? "Pending verification" : "Shortlist"}
            size="sm"
            variant="success"
            icon="checkmark"
            disabled={isDraftShortlist}
            onPress={() => {
              const res = shortlist(a.id);
              if (res === "draft") showToast("Shortlist saved â€” verify to confirm", "hourglass");
              else showToast("Shortlisted â€” it's a match!", "heart");
            }}
            className="flex-1"
          />
          <PillButton
            label="Pass"
            size="sm"
            variant="secondary"
            icon="close"
            onPress={() => rejectCandidate(a.id)}
            className="flex-1"
          />
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1" style={{ paddingTop: insets.top + 12 }}>
        <Text className="px-6 text-[26px] font-extrabold tracking-tight text-ink">Applicants</Text>
        <Text className="mt-1 px-6 text-[13.5px] text-ink-2">
          Everyone who swiped right on your vacancies.
        </Text>

        <FlatList
          data={applicants}
          keyExtractor={(a) => a.id}
          contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 12 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="people-outline"
              title="No applicants yet"
              subtitle="When candidates swipe right on your jobs, they'll land here ready for review."
            />
          }
          renderItem={({ item }) => renderRow(item)}
        />
      </View>
    </View>
  );
}
