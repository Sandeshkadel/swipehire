import React from "react";
import { FlatList, View as RNView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { CompanyLogo } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { PillButton } from "@/components/Button";
import { EmptyState } from "@/components/EmptyState";
import { useApp } from "@/store/AppStore";
import { jobSalary } from "@/lib/jobs";
import { timeAgo } from "@/lib/utils";
import type { Application } from "@/store/types";

export default function SeekerJobs() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state } = useApp();
  const meId = state.session?.userId;

  const myApps = state.applications
    .filter((a) => a.seekerId === meId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const drafts = myApps.filter((a) => a.status === "draft");
  const active = myApps.filter((a) => a.status === "sent");
  const shortlisted = myApps.filter((a) => a.status === "shortlisted");
  const rejected = myApps.filter((a) => a.status === "notSelected");

  const statusMeta: Record<string, { label: string; tone: "default" | "coral" | "indigo" | "mint" }> = {
    shortlisted: { label: "Shortlisted", tone: "mint" },
    sent: { label: "Applied", tone: "indigo" },
    draft: { label: "Draft", tone: "coral" },
    notSelected: { label: "Not selected", tone: "default" },
  };

  const renderRow = (a: Application) => {
    const job = state.jobs.find((j) => j.id === a.jobId);
    const company = job ? state.users[job.companyId] : null;
    if (!job) return null;
    return (
      <Pressable
        key={a.id}
        className="rounded-[26px] border border-line bg-surface p-5"
        onPress={() => router.push(`/job/${job.id}`)}
        accessibilityRole="button"
        accessibilityLabel={job.title}
      >
        <View className="flex-row items-center">
          <CompanyLogo name={company?.company?.name ?? "Company"} size={44} />
          <View className="ml-3 flex-1">
            <View className="flex-row items-center justify-between">
              <Text className="flex-1 text-[15px] font-bold text-ink" numberOfLines={1}>{job.title}</Text>
              <Tag label={statusMeta[a.status].label} tone={statusMeta[a.status].tone} />
            </View>
            <Text className="mt-0.5 text-[12.5px] text-ink-2" numberOfLines={1}>
              {company?.company?.name ?? "Company"} Â· {jobSalary(job)}
            </Text>
          </View>
        </View>
        {a.status === "draft" ? (
          <View className="mt-3 rounded-2xl bg-coral-soft px-4 py-3">
            <Text className="text-[12.5px] leading-4 text-ink-2">
              Waiting on verification before this is sent.
            </Text>
            <PillButton
              label="Verify & send"
              size="sm"
              icon="shield-checkmark"
              onPress={() => router.push("/verification")}
              className="mt-2 self-start"
            />
          </View>
        ) : (
          <View className="mt-3 flex-row items-center justify-between border-t border-line pt-3">
            <Text className="text-[12px] text-ink-3">Applied {timeAgo(a.createdAt)}</Text>
            <Ionicons name="chevron-forward" size={15} color="#9696A8" />
          </View>
        )}
      </Pressable>
    );
  };

  const sections: { title: string; count: number; apps: Application[]; empty?: string }[] = [
    { title: "Shortlisted", count: shortlisted.length, apps: shortlisted },
    { title: "Active", count: active.length, apps: active },
    { title: "Drafts", count: drafts.length, apps: drafts },
    { title: "History", count: rejected.length, apps: rejected },
  ];

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1" style={{ paddingTop: insets.top + 12 }}>
        <Text className="px-6 text-[26px] font-extrabold tracking-tight text-ink">My jobs</Text>
        <Text className="mt-1 px-6 text-[13.5px] text-ink-2">
          Track every application from draft to shortlist.
        </Text>

        <FlatList
          data={sections}
          keyExtractor={(s) => s.title}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 20 }}
          renderItem={({ item }) => (
            <RNView>
              <View className="mb-3 flex-row items-center justify-between px-1">
                <Text className="text-[15px] font-bold text-ink">{item.title}</Text>
                <Text className="text-[13px] font-semibold text-ink-3">{item.count}</Text>
              </View>
              {item.apps.length === 0 ? (
                <Text className="px-1 text-[13px] text-ink-3">
                  {item.title === "Drafts" ? "Swipe right on a role â€” it starts here until you verify." : "Nothing here yet."}
                </Text>
              ) : (
                item.apps.map(renderRow)
              )}
            </RNView>
          )}
          ListEmptyComponent={
            <EmptyState
              icon="briefcase-outline"
              title="No applications yet"
              subtitle="Swipe right on roles you love and they'll be tracked here."
            />
          }
        />
      </View>
    </View>
  );
}
