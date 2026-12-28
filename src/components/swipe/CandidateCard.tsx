import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { Glass } from "@/components/Glass";
import { Avatar } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { hashNum } from "@/lib/utils";
import type { Candidate } from "@/store/types";

function ScoreBadge({ score }: { score: number }) {
  const color = score >= 85 ? "#2FD193" : score >= 70 ? "#F5A623" : "#FF6B7A";
  const label = score >= 85 ? "Strong" : score >= 70 ? "Good" : "Basic";
  return (
    <View className="flex-row items-center rounded-full px-2.5 py-1" style={{ backgroundColor: `${color}1A` }}>
      <View className="mr-1.5 h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: color }}>
        <Text className="text-[9px] font-black text-white">{score}</Text>
      </View>
      <Text className="text-[11.5px] font-bold" style={{ color }}>
        Resume {label}
      </Text>
    </View>
  );
}

export function CandidateCard({ candidate }: { candidate: Candidate }) {
  return (
    <Glass className="flex-1 justify-between p-6" strong radius={26}>
      <View>
        <View className="flex-row items-center justify-between">
          <Avatar name={candidate.name} size={58} hue={hashNum(candidate.id)} />
          <ScoreBadge score={candidate.resumeScore} />
        </View>
        <Text className="mt-4 text-[24px] leading-7 font-extrabold tracking-tight text-ink">
          {candidate.name}
        </Text>
        <Text className="mt-1 text-[14px] font-medium text-indigo-deep">{candidate.headline}</Text>
        <Text className="mt-3 text-[13.5px] leading-5 text-ink-2" numberOfLines={4}>
          {candidate.bio}
        </Text>
      </View>

      <View>
        <View className="flex-row flex-wrap gap-2">
          {candidate.skills.slice(0, 6).map((s) => (
            <Tag key={s} label={s} />
          ))}
        </View>
        <View className="mt-5 flex-row items-center justify-between border-t border-line pt-4">
          <View className="flex-row items-center">
            <Ionicons name="briefcase-outline" size={15} color="#9696A8" />
            <Text className="ml-1 text-[13px] font-medium text-ink-2">
              {candidate.yearsExp} yrs experience
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name="ribbon-outline" size={15} color="#9696A8" />
            <Text className="ml-1 text-[13px] font-medium text-ink-2">
              {candidate.education[0]?.qualification ?? "Diploma"}
            </Text>
          </View>
        </View>
      </View>
    </Glass>
  );
}
