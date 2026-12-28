import React from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { CompanyLogo, VerifiedBadge } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { jobSalary, jobTypeMeta, distanceLabel } from "@/lib/jobs";
import { timeAgo, hashNum } from "@/lib/utils";
import { hapticSuccess } from "@/lib/haptics";

export default function JobDetail() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { state, currentUser, applyToJob, showToast } = useApp();

  const job = state.jobs.find((j) => j.id === params.id);
  const company = job ? state.users[job.companyId] : null;
  const me = currentUser;

  const myApp = job
    ? state.applications.find((a) => a.jobId === job.id && a.seekerId === me?.id)
    : undefined;

  if (!job) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <Text className="text-ink-2">Job not found.</Text>
      </View>
    );
  }

  const meta = jobTypeMeta(job.jobType);
  const apply = () => {
    const res = applyToJob(job.id);
    if (res === "already") return;
    hapticSuccess();
    if (res === "draft") {
      showToast("Saved as draft â€” verify to send", "hourglass");
    } else {
      showToast("Application sent", "paper-plane");
    }
  };

  const status = myApp?.status;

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
        <Text className="text-[15px] font-bold text-ink">Job details</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <View className="flex-1 flex-row items-center">
            <CompanyLogo name={company?.company?.name ?? "Company"} size={50} hue={hashNum(job.companyId)} />
            <View className="ml-3 flex-1">
              <View className="flex-row items-center gap-1.5">
                <Text className="max-w-[200px] text-[15px] font-bold text-ink" numberOfLines={1}>
                  {company?.company?.name ?? "Company"}
                </Text>
                {company?.verification === "verified" ? <VerifiedBadge compact /> : null}
              </View>
              <Text className="mt-0.5 text-[12.5px] text-ink-2">
                {distanceLabel(job.distanceKm, job.location)}
              </Text>
            </View>
          </View>
        </View>

        <Text className="mt-5 text-[28px] leading-9 font-extrabold tracking-tight text-ink">{job.title}</Text>
        <View className="mt-3 flex-row flex-wrap items-center gap-2">
          <Tag label={jobSalary(job)} tone="coral" className="px-3 py-1.5" />
          <Tag label={meta.label} tone="indigo" />
          <Tag label={timeAgo(job.postedAt)} tone="default" />
        </View>

        <Section title="About the role">
          <Text className="text-[14px] leading-6 text-ink-2">{job.description}</Text>
        </Section>

        <Section title="Skills we're looking for">
          <View className="flex-row flex-wrap gap-2">
            {job.skills.map((s) => (
              <Tag key={s} label={s} tone="indigo" />
            ))}
          </View>
        </Section>

        <Section title="Requirements">
          {job.requirements.map((r, i) => (
            <View key={i} className="mb-2 flex-row items-start">
              <View className="mt-1 mr-2.5 h-1.5 w-1.5 rounded-full bg-coral" />
              <Text className="flex-1 text-[13.5px] leading-5 text-ink-2">{r}</Text>
            </View>
          ))}
        </Section>

        <Section title="Perks & benefits">
          {job.benefits.map((b, i) => (
            <View key={i} className="mb-2 flex-row items-center">
              <Ionicons name="sparkles" size={14} color="#2FD193" style={{ marginRight: 8 }} />
              <Text className="flex-1 text-[13.5px] text-ink-2">{b}</Text>
            </View>
          ))}
        </Section>
      </ScrollView>

      <View
        className="border-t border-line bg-surface-strong px-5 py-4"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        {status ? (
          <View className="flex-row items-center gap-3">
            <View className="flex-1 flex-row items-center justify-center rounded-full border border-line bg-surface py-4">
              <Ionicons
                name={status === "shortlisted" ? "checkmark-done-circle" : "checkmark-circle"}
                size={18}
                color={status === "shortlisted" ? "#2FD193" : "#5B5FEF"}
                style={{ marginRight: 8 }}
              />
              <Text className="text-[15px] font-semibold text-ink">
                {status === "shortlisted" ? "Shortlisted" : status === "draft" ? "Draft saved" : "Applied"}
              </Text>
            </View>
            {status === "shortlisted" ? (
              <PillButton
                label="Chat"
                variant="success"
                icon="chatbubble-ellipses-outline"
                onPress={() => router.replace(`/chat/${myApp?.id}`)}
                className="flex-1"
              />
            ) : null}
          </View>
        ) : (
          <PillButton
            label="Apply now"
            icon="paper-plane-outline"
            onPress={apply}
            disabled={me?.verification === "pending"}
          />
        )}
      </View>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mt-6">
      <Text className="mb-3 text-[15px] font-bold text-ink">{title}</Text>
      {children}
    </View>
  );
}
