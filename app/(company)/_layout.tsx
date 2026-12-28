import React, { useMemo } from "react";
import { Stack } from "expo-router/stack";
import { usePathname, useRouter, type Href } from "expo-router";
import { View } from "@/tw";
import { TabBar } from "@/components/TabBar";
import { useApp } from "@/store/AppStore";

export default function CompanyLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { state } = useApp();

  const active = useMemo(() => {
    if (pathname.startsWith("/hires")) return "hires";
    if (pathname.startsWith("/applicants")) return "applicants";
    if (pathname.startsWith("/company")) return "company";
    return "vacancies";
  }, [pathname]);

  const hireCount = state.applications.filter(
    (a) => a.companyId === state.session?.userId && a.status === "shortlisted",
  ).length;
  const applicantCount = state.applications.filter(
    (a) => a.companyId === state.session?.userId && a.status !== "notSelected" && !a.shortlistDraft,
  ).length;

  const tabs = useMemo(
    () => [
      { key: "vacancies", label: "Vacancies", icon: "storefront-outline", activeIcon: "storefront" },
      { key: "hires", label: "Hires", icon: "heart-outline", activeIcon: "heart", badge: hireCount },
      { key: "applicants", label: "Applicants", icon: "people-outline", activeIcon: "people", badge: applicantCount },
      { key: "company", label: "Company", icon: "business-outline", activeIcon: "business" },
    ],
    [hireCount, applicantCount],
  );

  return (
    <View className="flex-1">
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }} />
      <TabBar tabs={tabs} active={active} onChange={(key) => router.navigate(`/${key}` as Href)} />
    </View>
  );
}
