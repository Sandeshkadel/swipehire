import React from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Avatar, VerifiedBadge } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { VerificationCard } from "@/components/VerificationCard";
import { useApp } from "@/store/AppStore";
import { hapticLight } from "@/lib/haptics";

export default function SeekerProfile() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentUser, logout, resetDemo, showToast } = useApp();
  const me = currentUser;
  if (!me?.seeker) return null;
  const s = me.seeker;

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <ScrollView
        contentContainerStyle={{ paddingTop: insets.top + 20, paddingHorizontal: 24, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center justify-between">
          <Text className="text-[26px] font-extrabold tracking-tight text-ink">Profile</Text>
          <View className="flex-row items-center gap-2">
            <View className="flex-row items-center gap-1 rounded-full bg-surface px-3 py-1.5" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
              <Ionicons name="shield-checkmark" size={14} color={me.verification === "verified" ? "#2FD193" : "#9696A8"} />
              <Text className="text-[12px] font-bold text-ink-2">
                {me.verification === "verified" ? "Verified" : me.verification === "pending" ? "Pending" : "Unverified"}
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-5 items-center">
          <Avatar name={s.name || "You"} size={84} />
          <Text className="mt-3 text-[22px] font-extrabold tracking-tight text-ink">{s.name || "Your name"}</Text>
          <View className="mt-1 flex-row items-center gap-2">
            <Text className="text-[14px] font-medium text-indigo-deep">{s.headline || "Your headline"}</Text>
            {me.verification === "verified" ? <VerifiedBadge /> : null}
          </View>
          <Text className="mt-1 text-[12.5px] text-ink-3">Based in {me.location}</Text>
        </View>

        <View className="mt-6">
          <VerificationCard
            status={me.verification}
            onStart={() => router.push("/verification")}
            summary={
              me.verification === "verified"
                ? "Your badge is live â€” applications go out instantly."
                : "Swipe-right applications stay drafts until you complete verification."
            }
          />
        </View>

        <Section title="About">
          <Text className="text-[14px] leading-5 text-ink-2">{s.bio || "Add a short bio so employers know who you are."}</Text>
        </Section>

        <Section title={`Skills Â· ${s.skills.length}`}>
          <View className="flex-row flex-wrap gap-2">
            {s.skills.map((sk) => (
              <Tag key={sk} label={sk} tone="indigo" />
            ))}
            {s.skills.length === 0 ? <Text className="text-[13px] text-ink-3">No skills added yet.</Text> : null}
          </View>
        </Section>

        <Section title="Experience">
          {s.experience.map((e, i) => (
            <View key={e.id ?? i} className="mb-3 rounded-2xl border border-line bg-surface px-4 py-3">
              <Text className="text-[14px] font-bold text-ink">{e.role}</Text>
              <Text className="text-[12.5px] text-ink-2">{e.company}</Text>
              <Text className="mt-0.5 text-[11.5px] text-ink-3">{e.duration}</Text>
            </View>
          ))}
          {s.experience.length === 0 ? <Text className="text-[13px] text-ink-3">No experience listed.</Text> : null}
        </Section>

        <Section title="Education">
          {s.education.map((e, i) => (
            <View key={e.id ?? i} className="mb-3 rounded-2xl border border-line bg-surface px-4 py-3">
              <Text className="text-[14px] font-bold text-ink">{e.qualification}</Text>
              <Text className="text-[12.5px] text-ink-2">{e.institution} Â· {e.year}</Text>
            </View>
          ))}
          {s.education.length === 0 ? <Text className="text-[13px] text-ink-3">No education listed.</Text> : null}
        </Section>

        <Pressable
          onPress={() => {
            hapticLight();
            logout();
          }}
          className="mt-2 flex-row items-center justify-center rounded-full border border-line bg-surface py-4"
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
