import React, { useMemo, useState } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Logo } from "@/components/ScreenSplash";
import { IconButton, PillButton } from "@/components/Button";
import { SwipeDeck } from "@/components/swipe/SwipeDeck";
import { CandidateCard } from "@/components/swipe/CandidateCard";
import { HireStamp, PassStamp } from "@/components/swipe/Stamp";
import { Sheet } from "@/components/Sheet";
import { EmptyState } from "@/components/EmptyState";
import { Tag } from "@/components/Chip";
import { useApp } from "@/store/AppStore";
import { estimateNextBatch } from "@/lib/utils";
import { hapticMedium, hapticSuccess } from "@/lib/haptics";
import type { Candidate, Job } from "@/store/types";

interface DeckItem {
  candidate: Candidate;
  job: Job;
  score: number;
}

export default function CompanyVacancies() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state, companyHire, showToast } = useApp();
  const meId = state.session?.userId;

  const [dismissed, setDismissed] = useState<Set<string>>(new Set());
  const [history, setHistory] = useState<{ item: DeckItem; hired: boolean; appId?: string }[]>([]);
  const [verifySheet, setVerifySheet] = useState(false);
  const [detail, setDetail] = useState<DeckItem | null>(null);

  const pool = useMemo(() => {
    const myJobs = state.jobs.filter((j) => j.companyId === meId);
    if (myJobs.length === 0) return [];
    const applied = new Set(state.applications.filter((a) => a.companyId === meId).map((a) => a.seekerId));
    const items = Object.values(state.candidates)
      .filter((c) => !applied.has(c.id) && !dismissed.has(c.id))
      .map((candidate) => {
        let best = myJobs[0];
        let bestScore = -1;
        for (const j of myJobs) {
          const overlap = j.skills.filter((s) => candidate.skills.includes(s)).length;
          const catWords = j.category.toLowerCase().split(/[\s/&]+/);
          const catFit = catWords.some((w) =>
            (candidate.headline + " " + candidate.skills.join(" ")).toLowerCase().includes(w),
          );
          const score = overlap * 22 + (catFit ? 28 : 0) + candidate.resumeScore / 8;
          if (score > bestScore) {
            bestScore = score;
            best = j;
          }
        }
        return { candidate, job: best, score: bestScore };
      })
      .sort((a, b) => b.score - a.score);
    return items;
  }, [state.jobs, state.candidates, state.applications, meId, dismissed]);

  const deck = pool;
  const top = deck[0];

  const dismissItem = (item: DeckItem, hired = false) => {
    setDismissed((prev) => new Set(prev).add(item.candidate.id));
    setHistory((prev) => [...prev.slice(-9), { item, hired }]);
  };

  const handleRight = (item: DeckItem) => {
    const res = companyHire(item.job.id, item.candidate.id);
    if (res === "draft") {
      dismissItem(item, true);
      setVerifySheet(true);
      return;
    }
    hapticSuccess();
    dismissItem(item, true);
  };

  const handleLeft = (item: DeckItem) => {
    hapticMedium();
    dismissItem(item);
  };

  const undo = () => {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory((prev) => prev.slice(0, -1));
    setDismissed((prev) => {
      const next = new Set(prev);
      next.delete(last.item.candidate.id);
      return next;
    });
  };

  const myJobCount = state.jobs.filter((j) => j.companyId === meId).length;

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-1 px-5" style={{ paddingTop: insets.top + 12 }}>
        <View className="mb-4 flex-row items-center justify-between">
          <Logo size={30} />
          <IconButton
            icon="add-circle"
            size={26}
            color="#5B5FEF"
            onPress={() => router.push("/post-job")}
            label="Post a vacancy"
          />
        </View>

        <View className="mb-4 flex-row items-center justify-between px-1">
          <Text className="text-[14px] font-semibold text-ink-2">
            {deck.length > 0 ? `${deck.length} candidates ranked for you` : "No more candidates"}
          </Text>
          {top ? (
            <Text className="rounded-full bg-indigo-soft px-2.5 py-1 text-[11.5px] font-bold text-indigo-deep">
              Top fit Â· {top.job.title}
            </Text>
          ) : null}
        </View>

        <SwipeDeck<DeckItem>
          items={deck}
          keyExtractor={(i) => i.candidate.id}
          renderFront={(item) => <CandidateCard candidate={item.candidate} />}
          stampRight={<HireStamp />}
          stampLeft={<PassStamp />}
          onSwipedRight={handleRight}
          onSwipedLeft={handleLeft}
          onInfo={(item) => setDetail(item)}
          emptyNode={
            <EmptyState
              icon="people-outline"
              title="You're all caught up"
              subtitle={myJobCount === 0 ? "Post your first vacancy to start meeting candidates." : estimateNextBatch()}
              actionLabel={myJobCount === 0 ? "Post a vacancy" : "Post another"}
              onAction={() => router.push("/post-job")}
            />
          }
        />

        <View className="flex-row items-center justify-center gap-4 py-4" style={{ paddingBottom: 24 }}>
          <IconButton icon="refresh" size={20} color="#5A5A6E" onPress={undo} label="Undo" disabled={history.length === 0} className="h-12 w-12 bg-surface-strong" />
          <IconButton icon="close" size={28} color="#5A5A6E" onPress={() => top && handleLeft(top)} label="Pass" className="h-16 w-16 border-line-strong bg-surface-strong" />
          <IconButton icon="information-circle-outline" size={26} color="#5B5FEF" onPress={() => top && setDetail(top)} label="Details" className="h-14 w-14" />
          <IconButton icon="checkmark" size={28} color="#2FD193" onPress={() => top && handleRight(top)} label="Hire" className="h-16 w-16 border-mint/40 bg-mint-soft" />
        </View>
      </View>

      <Sheet visible={!!detail} onClose={() => setDetail(null)} title="Candidate details" height={520}>
        {detail ? (
          <View>
            <View className="flex-row items-center">
              <View className="flex-1">
                <Text className="text-[20px] font-extrabold text-ink">{detail.candidate.name}</Text>
                <Text className="text-[13.5px] font-medium text-indigo-deep">{detail.candidate.headline}</Text>
                <Text className="mt-0.5 text-[12.5px] text-ink-3">Matched with: {detail.job.title}</Text>
              </View>
              <Tag label={`Resume ${detail.candidate.resumeScore}`} tone={detail.candidate.resumeScore >= 85 ? "mint" : "coral"} />
            </View>
            <Text className="mt-4 text-[13.5px] leading-5 text-ink-2">{detail.candidate.bio}</Text>
            <View className="mt-4 flex-row flex-wrap gap-2">
              {detail.candidate.skills.map((s) => (
                <Tag key={s} label={s} tone="indigo" />
              ))}
            </View>
            <View className="mt-4">
              <Text className="mb-2 text-[13px] font-bold text-ink">Experience</Text>
              {detail.candidate.experience.map((e) => (
                <View key={e.id} className="mb-2 rounded-2xl border border-line bg-surface px-4 py-3">
                  <Text className="text-[13.5px] font-bold text-ink">{e.role} Â· {e.company}</Text>
                  <Text className="text-[12px] text-ink-3">{e.duration}</Text>
                </View>
              ))}
            </View>
            <View className="mt-5 flex-row gap-3">
              <PillButton
                label="Pass"
                variant="secondary"
                onPress={() => {
                  setDetail(null);
                  handleLeft(detail);
                }}
                className="flex-1"
              />
              <PillButton
                label="Hire"
                variant="success"
                icon="checkmark"
                onPress={() => {
                  setDetail(null);
                  handleRight(detail);
                }}
                className="flex-1"
              />
            </View>
          </View>
        ) : null}
      </Sheet>

      <Sheet visible={verifySheet} onClose={() => setVerifySheet(false)} title="Verify to shortlist" height={400}>
        <View className="items-center pt-2">
          <View className="mb-4 h-16 w-16 items-center justify-center rounded-[24px] bg-indigo-soft">
            <Ionicons name="shield-checkmark" size={30} color="#5B5FEF" />
          </View>
          <Text className="mb-2 text-center text-[17px] font-bold text-ink">
            Shortlists unlock once you're verified
          </Text>
          <Text className="mb-6 text-center text-[13.5px] leading-5 text-ink-2">
            Complete a 2-minute business verification. Then your Hires list and candidate chat go live â€” and candidates see you're trusted.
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
            <PillButton label="Keep browsing" variant="secondary" onPress={() => setVerifySheet(false)} />
          </View>
        </View>
      </Sheet>
    </View>
  );
}
