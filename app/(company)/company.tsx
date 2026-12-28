import React from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { CompanyLogo, VerifiedBadge } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { VerificationCard } from "@/components/VerificationCard";
import { PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { timeAgo } from "@/lib/utils";
import { hapticLight } from "@/lib/haptics";

export default function CompanyProfile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state, currentUser, logout, resetDemo, showToast } = useApp();
  const me = currentUser;
  if (!me?.company) return null;
  const c = me.company;

  const myJobs = state.jobs.filter((j) => j.companyId === me.id);
  const pendingApplicants = state.applications.filter(
    (a) => a.companyId === me.id && a.status === "sent",
  ).length;

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 20, paddingHorizontal: 24, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <Text className="text-[26px] font-extrabold tracking-tight text-ink">Company</Text>
          <View className="flex-row items-center gap-1 rounded-full bg-surface px-3 py-1.5" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
            <Ionicons name="shield-checkmark" size={14} color={me.verification === "verified" ? "#2FD193" : "#9696A8"} />
            <Text className="text-[12px] font-bold text-ink-2">
              {me.verification === "verified" ? "Verified" : me.verification === "pending" ? "Pending" : "Unverified"}
            </Text>
          </View>
        </View>

        <View className="mt-5 items-center">
          <CompanyLogo name={c.name || "Your business"} size={84} />
          <Text className="mt-3 text-center text-[22px] leading-7 font-extrabold tracking-tight text-ink">
            {c.name || "Your business"}
          </Text>
          <View className="mt-1 flex-row items-center gap-2">
            <Text className="text-[13.5px] text-ink-2">{c.location}</Text>
            {me.verification === "verified" ? <VerifiedBadge /> : null}
          </View>
        </View>

        <View className="mt-6">
          <VerificationCard
            status={me.verification}
            onStart={() => router.push("/verification")}
            summary={
              me.verification === "verified"
                ? "Candidates see your verified badge and your hires are finalised instantly."
                : "Shortlists stay drafts until verification â€” then matches and chat unlock."
            }
          />
        </View>

        <View className="mt-6">
          <PillButton
            label="Post a vacancy"
            variant="indigo"
            icon="add-circle-outline"
            onPress={() => router.push("/post-job")}
          />
        </View>

        <Section title={`Open vacancies Â· ${myJobs.length}`}>
          {myJobs.map((j) => (
            <Pressable
              key={j.id}
              onPress={() => router.push(`/vacancy/${j.id}`)}
              className="mb-3 rounded-2xl border border-line bg-surface px-4 py-3"
              accessibilityRole="button"
              accessibilityLabel={j.title}
            >
              <View className="flex-row items-center justify-between">
                <Text className="flex-1 text-[14px] font-bold text-ink" numberOfLines={1}>{j.title}</Text>
                <Ionicons name="chevron-forward" size={15} color="#9696A8" />
              </View>
              <Text className="mt-0.5 text-[12px] text-ink-3">Posted {timeAgo(j.postedAt)}</Text>
            </Pressable>
          ))}
          {myJobs.length === 0 ? (
            <Text className="text-[13px] text-ink-3">No vacancies posted yet.</Text>
          ) : null}
        </Section>

        <Section title="Business details">
          <InfoRow icon="call-outline" value={c.phone} />
          <InfoRow icon="mail-outline" value={c.email} />
          <InfoRow icon="location-outline" value={c.location} />
          {c.website ? <InfoRow icon="globe-outline" value={c.website} /> : null}
          <InfoRow icon="person-outline" value={`${c.ownerName} Â· ${c.ownerTitle}`} />
          <InfoRow icon="calendar-outline" value={`Incorporated ${c.incorporationDate}`} />
        </Section>

        <Section title="Activity">
          <View className="flex-row gap-3">
            <View className="flex-1 rounded-3xl border border-line bg-surface p-4">
              <Text className="text-[24px] font-extrabold text-ink">{myJobs.length}</Text>
              <Text className="text-[12px] text-ink-2">Vacancies</Text>
            </View>
            <View className="flex-1 rounded-3xl border border-line bg-surface p-4">
              <Text className="text-[24px] font-extrabold text-ink">{pendingApplicants}</Text>
              <Text className="text-[12px] text-ink-2">Pending applicants</Text>
            </View>
          </View>
        </Section>

        <Pressable
          onPress={() => {
            hapticLight();
            logout();
          }}
          className="mt-6 flex-row items-center justify-center rounded-full border border-line bg-surface py-4"
          accessibilityRole="button"
          accessibilityLabel="Sign out"
        >
          <Ionicons name="log-out-outline" size={18} color="#FF5A5F" style={{ marginRight: 8 }} />
          <Text className="text-[15px] font-semibold text-rose">Sign out</Text>
        </Pressable>

        <Pressable
          onPress={() => {
            resetDemo();
            showToast("Demo data reset", "refresh");
          }}
          className="mt-3 py-3"
          accessibilityRole="button"
          accessibilityLabel="Reset demo data"
        >
          <Text className="text-center text-[12.5px] font-medium text-ink-3">Reset demo data</Text>
        </Pressable>
      </ScrollView>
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

function InfoRow({ icon, value }: { icon: string; value: string }) {
  return (
    <View className="mb-2.5 flex-row items-center">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-surface" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
        <Ionicons name={icon as any} size={16} color="#5B5FEF" />
      </View>
      <Text className="ml-3 flex-1 text-[13.5px] text-ink-2" numberOfLines={1}>{value}</Text>
    </View>
  );
}
