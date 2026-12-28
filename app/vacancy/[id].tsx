import React from "react";
import { FlatList } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Avatar } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { jobSalary, jobTypeMeta } from "@/lib/jobs";
import { timeAgo } from "@/lib/utils";
import type { Application } from "@/store/types";

export default function VacancyDetail() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { state, shortlist, rejectCandidate, showToast } = useApp();

  const job = state.jobs.find((j) => j.id === params.id);
  if (!job) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <Text className="text-ink-2">Vacancy not found.</Text>
      </View>
    );
  }

  const apps = state.applications
    .filter((a) => a.jobId === job.id && a.status !== "notSelected")
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const meta = jobTypeMeta(job.jobType);

  const renderRow = (a: Application) => {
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
    const isShortlisted = a.status === "shortlisted";
    const isDraftShortlist = a.shortlistDraft;
    return (
      <View key={a.id} className="mb-3 rounded-[26px] border border-line bg-surface p-4">
        <View className="flex-row items-center">
          <Avatar name={candidate.name} size={42} />
          <View className="ml-3 flex-1">
            <Text className="text-[14.5px] font-bold text-ink">{candidate.name}</Text>
            <Text className="text-[12px] text-ink-2" numberOfLines={1}>{candidate.headline}</Text>
          </View>
          {isShortlisted ? (
            <Tag label="Hired" tone="mint" />
          ) : isDraftShortlist ? (
            <Tag label="Awaiting verify" tone="coral" />
          ) : (
            <Tag label="Applied" tone="indigo" />
          )}
        </View>
        {!isShortlisted ? (
          <View className="mt-3 flex-row gap-2">
            <PillButton
              label={isDraftShortlist ? "Pending verify" : "Shortlist"}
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
        ) : (
          <Pressable
            onPress={() => router.push(`/chat/${a.id}`)}
            className="mt-3 flex-row items-center justify-center rounded-full bg-mint-soft py-2.5"
            accessibilityRole="button"
          >
            <Text className="text-[13px] font-bold text-[#1b9a6b]">Open chat</Text>
          </Pressable>
        )}
      </View>
    );
  };

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-row items-center justify-between px-5" style={{ paddingTop: insets.top + 12 }}>
        <Pressable
          onPress={() => router.back()}
          className="rounded-full border border-line bg-surface p-2.5"
          accessibilityLabel="Close"
        >
          <Ionicons name="chevron-down" size={20} color="#171720" />
        </Pressable>
        <Text className="text-[15px] font-bold text-ink">Vacancy</Text>
        <View className="w-10" />
      </View>

      <FlatList
        data={apps}
        keyExtractor={(a) => a.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        ListHeaderComponent={
          <View>
            <Text className="text-[26px] leading-8 font-extrabold tracking-tight text-ink">{job.title}</Text>
            <View className="mt-2 flex-row flex-wrap gap-2">
              <Tag label={jobSalary(job)} tone="coral" />
              <Tag label={meta.label} tone="indigo" />
              <Tag label={job.location} tone="default" />
            </View>
            <Text className="mt-3 text-[13.5px] leading-5 text-ink-2">{job.description}</Text>
            <Text className="mt-6 mb-3 text-[15px] font-bold text-ink">
              Applicants Â· {apps.length}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <Text className="mt-4 text-center text-[13.5px] text-ink-3">
            No applicants yet â€” keep it visible and candidates will come.
          </Text>
        }
        renderItem={({ item }) => renderRow(item)}
      />
    </View>
  );
}
