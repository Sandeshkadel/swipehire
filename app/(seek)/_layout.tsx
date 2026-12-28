import React, { useMemo } from "react";
import { Stack } from "expo-router/stack";
import { usePathname, useRouter, type Href } from "expo-router";
import { View } from "@/tw";
import { TabBar } from "@/components/TabBar";
import { useApp } from "@/store/AppStore";

export default function SeekLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { state } = useApp();

  const active = useMemo(() => {
    if (pathname.startsWith("/matches")) return "matches";
    if (pathname.startsWith("/my-jobs")) return "my-jobs";
    if (pathname.startsWith("/profile")) return "profile";
    return "discover";
  }, [pathname]);

  const matchCount = state.applications.filter(
    (a) => a.seekerId === state.session?.userId && a.status === "shortlisted",
  ).length;

  const tabs = useMemo(
    () => [
      { key: "discover", label: "Discover", icon: "layers-outline", activeIcon: "layers" },
      { key: "matches", label: "Matches", icon: "heart-outline", activeIcon: "heart", badge: matchCount },
      { key: "my-jobs", label: "Jobs", icon: "briefcase-outline", activeIcon: "briefcase" },
      { key: "profile", label: "Profile", icon: "person-outline", activeIcon: "person" },
    ],
    [matchCount],
  );

  return (
    <View className="flex-1">
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }} />
      <TabBar tabs={tabs} active={active} onChange={(key) => router.navigate(`/${key}` as Href)} />
    </View>
  );
}
