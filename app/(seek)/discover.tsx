import React, { useEffect, useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { View, Text } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Logo } from "@/components/ScreenSplash";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";
import { JobCard } from "@/components/swipe/JobCard";
import { ApplyStamp, SkipStamp } from "@/components/swipe/Stamp";
import { Sheet } from "@/components/Sheet";
import { Chip } from "@/components/Chip";
import { RadiusSlider } from "@/components/RadiusSlider";
import { Toggle } from "@/components/Toggle";
import { EmptyState } from "@/components/EmptyState";
import { IconButton, PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { applyFilters, CATEGORY_ICONS } from "@/lib/jobs";
import { CATEGORIES, COLORS } from "@/theme/tokens";
import { estimateNextBatch } from "@/lib/utils";
import { hapticMedium, hapticSuccess } from "@/lib/haptics";
import type { Job } from "@/store/types";

export default function DiscoverScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state, currentUser, applyToJob, withdrawApplication, setFilters, showToast } = useApp();
  const me = currentUser;
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<{ job: Job; applied: boolean; appId?: string }[]>([]);
  const [verifySheet, setVerifySheet] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const meId = me?.id;
  const mySkills = me?.seeker?.skills ?? [];

  const derived = useMemo(() => {
    const appliedIds = new Set(
      state.applications.filter((a) => a.seekerId === meId).map((a) => a.jobId),
    );
    const base = applyFilters(state.jobs, state.filters, mySkills);
    return base.filter((j) => !appliedIds.has(j.id) && !dismissed.has(j.id));
  }, [state.jobs, state.applications, state.filters, mySkills, meId, dismissed]);

  const deck = derived;
  const top = deck[0];

  const findAppId = (jobId: string) =>
    state.applications.find((a) => a.seekerId === meId && a.jobId === jobId)?.id;

  const dismissJob = (job: Job, applied = false) => {
    const appId = applied ? findAppId(job.id) : undefined;
    setDismissed((prev) => new Set(prev).add(job.id));
    setHistory((prev) => [...prev.slice(-9), { job, applied, appId }]);
  };

  const handleRight = (job: Job) => {
    const res = applyToJob(job.id);
    if (res === "already") {
      dismissJob(job);
      return;
    }
    hapticSuccess();
    if (res === "draft") {
      dismissJob(job, true);
      setVerifySheet(true);
    } else {
      dismissJob(job, true);
      showToast("Application sent", "paper-plane");
    }
  };

  const handleLeft = (job: Job) => {
    hapticMedium();
    dismissJob(job);
  };

  const undo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((prev) => prev.slice(0, -1));
    setDismissed((prev) => {
      const next = new Set(prev);
      next.delete(last.job.id);
      return next;
    });
    if (last.applied && last.appId) withdrawApplication(last.appId);
  };

  const filtersActive =
    !!state.filters.category ||
    state.filters.jobType !== "all" ||
    state.filters.immediateStart ||
    state.filters.radiusKm !== 25;

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1 px-5" style={{ paddingTop: insets.top + 12 }}>
        <View className="mb-4 flex-row items-center justify-between">
          <Logo size={30} />
          <View className="flex-row items-center gap-2">
            <IconButton
              icon="options-outline"
              color={filtersActive ? "#FF5A5F" : "#5B5FEF"}
              onPress={() => setFiltersOpen(true)}
              label="Filters"
              badge={filtersActive}
            />
          </View>
        </View>

        <View className="mb-4 flex-row items-center justify-between px-1">
          <Text className="text-[14px] font-semibold text-ink-2">
            {deck.length > 0 ? (
              <>
                {deck.length} {deck.length === 1 ? "role" : "roles"} matched for you
              </>
            ) : (
              "No more roles"
            )}
          </Text>
          {top ? (
            <Text className="rounded-full bg-indigo-soft px-2.5 py-1 text-[11.5px] font-bold text-indigo-deep">
              {top.category}
            </Text>
          ) : null}
        </View>

        <SwipeDeck<Job>
          items={deck}
          keyExtractor={(j) => j.id}
          renderFront={(job) => <JobCard job={job} company={state.users[job.companyId] ?? null} />}
          stampRight={<ApplyStamp />}
          stampLeft={<SkipStamp />}
          onSwipedRight={handleRight}
          onSwipedLeft={handleLeft}
          onInfo={(job) => router.push(`/job/${job.id}`)}
          emptyNode={
            <EmptyState
              icon="sparkles-outline"
              title="You're all caught up"
              subtitle={estimateNextBatch()}
              actionLabel="Adjust filters"
              onAction={() => setFiltersOpen(true)}
            />
          }
        />

        <View className="flex-row items-center justify-center gap-4 py-4" style={{ paddingBottom: 24 }}>
          <IconButton icon="refresh" size={20} color="#5A5A6E" onPress={undo} label="Undo" disabled={history.length === 0} className="h-12 w-12 bg-surface-strong" />
          <IconButton icon="close" size={28} color="#5A5A6E" onPress={() => top && handleLeft(top)} label="Skip" className="h-16 w-16 border-line-strong bg-surface-strong" />
          <IconButton icon="information-circle-outline" size={26} color="#5B5FEF" onPress={() => top && router.push(`/job/${top.id}`)} label="Details" className="h-14 w-14" />
          <IconButton icon="heart" size={26} color="#FF5A5F" onPress={() => top && handleRight(top)} label="Apply" className="h-16 w-16 border-coral/40 bg-coral-soft" />
        </View>
      </View>

      <Sheet visible={filtersOpen} onClose={() => setFiltersOpen(false)} title="Discover filters" height={560}>
        <Text className="mb-2 text-[13px] font-medium text-ink-2">Category</Text>
        <View className="flex-row flex-wrap gap-2">
          <Chip label="All" selected={!state.filters.category} onPress={() => setFilters({ category: null })} />
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={c}
              icon={CATEGORY_ICONS[c] as any}
              selected={state.filters.category === c}
              onPress={() => setFilters({ category: state.filters.category === c ? null : c })}
            />
          ))}
        </View>

        <Text className="mt-5 mb-2 text-[13px] font-medium text-ink-2">Type</Text>
        <View className="flex-row flex-wrap gap-2">
          {(["all", "full-time", "part-time", "gig"] as const).map((t) => (
            <Chip
              key={t}
              label={t === "all" ? "Any type" : t === "full-time" ? "Full-time" : t === "part-time" ? "Part-time" : "Gig / Flex"}
              selected={state.filters.jobType === t}
              onPress={() => setFilters({ jobType: t })}
            />
          ))}
        </View>

        <View className="mt-5">
          <RadiusSlider
            value={state.filters.radiusKm}
            min={1}
            max={50}
            onChange={(v) => setFilters({ radiusKm: v })}
          />
        </View>

        <View className="mt-3">
          <Toggle
            value={state.filters.immediateStart}
            onChange={(v) => setFilters({ immediateStart: v })}
            label="Can start immediately"
            subtitle="Only show roles that need someone right away"
          />
        </View>
      </Sheet>

      <Sheet visible={verifySheet} onClose={() => setVerifySheet(false)} title="Verify to send it" height={400}>
        <View className="items-center pt-2">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-[24px] bg-coral-soft">
            <Ionicons name="shield-checkmark" size={30} color={COLORS.coral} />
          </View>
          <Text className="mb-2 text-center text-[17px] font-bold text-ink">
            Your application is saved as a draft
          </Text>
          <Text className="mb-6 text-center text-[13.5px] leading-5 text-ink-2">
            Complete a 2-minute verification and it'll be sent instantly â€” plus you'll unlock shortlists, matches and chat.
          </Text>
          <View className="w-full gap-3">
            <PillButton
              label="Verify now"
              icon="shield-checkmark"
              onPress={() => {
                setVerifySheet(false);
                router.push("/verification");
              }}
            />
            <PillButton label="Browse more" variant="secondary" onPress={() => setVerifySheet(false)} />
          </View>
        </View>
      </Sheet>
    </View>
  );
}
