import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { Surface } from "@/components/Surface";
import { CompanyLogo, VerifiedBadge } from "@/components/Avatar";
import { Tag } from "@/components/Chip";
import { jobSalary, jobTypeMeta, distanceLabel } from "@/lib/jobs";
import { hashNum } from "@/lib/utils";
import { RADIUS } from "@/theme/tokens";
import type { Job, User } from "@/store/types";

interface JobCardProps {
  job: Job;
  company: User | null;
}

export function JobCard({ job, company }: JobCardProps) {
  const verified = company?.verification === "verified";
  const meta = jobTypeMeta(job.jobType);
  const name = company?.company?.name ?? "Company";
  return (
    <Surface elevated className="flex-1 justify-between p-6" radius={RADIUS.card}>
      <View>
        <View className="flex-row items-center justify-between">
          <View className="flex-1 flex-row items-center">
            <CompanyLogo name={name} size={44} hue={hashNum(job.companyId)} />
            <View className="ml-3 flex-1">
              <View className="flex-row items-center gap-1.5">
                <Text className="max-w-[180px] text-[15px] font-bold text-ink" numberOfLines={1}>
                  {name}
                </Text>
                {verified ? <VerifiedBadge compact /> : null}
              </View>
              <Text className="mt-0.5 text-[12.5px] text-ink-2">{job.location}</Text>
            </View>
          </View>
          <View className="rounded-2xl bg-coral-soft px-3 py-2">
            <Text className="text-[14px] font-black text-coral-deep">{jobSalary(job)}</Text>
          </View>
        </View>

        <Text className="mt-5 text-[26px] leading-8 font-extrabold tracking-tight text-ink">
          {job.title}
        </Text>
        <Text className="mt-2 text-[14px] leading-5 text-ink-2" numberOfLines={4}>
          {job.description}
        </Text>
      </View>

      <View>
        <View className="flex-row flex-wrap gap-2">
          {job.skills.slice(0, 6).map((s) => (
            <Tag key={s} label={s} />
          ))}
        </View>
        <View className="mt-5 flex-row items-center justify-between border-t border-line pt-4">
          <View className="flex-row items-center">
            <Ionicons name="location-outline" size={15} color="#9696A8" />
            <Text className="ml-1 text-[13px] font-medium text-ink-2">
              {distanceLabel(job.distanceKm, job.location)}
            </Text>
          </View>
          <View className="flex-row items-center">
            <Ionicons name={meta.icon as any} size={15} color="#9696A8" />
            <Text className="ml-1 text-[13px] font-medium text-ink-2">{meta.label}</Text>
          </View>
        </View>
      </View>
    </Surface>
  );
}
