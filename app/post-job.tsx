import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Field } from "@/components/Field";
import { Chip } from "@/components/Chip";
import { Toggle } from "@/components/Toggle";
import { PillButton } from "@/components/Button";
import { useApp } from "@/store/AppStore";
import { CATEGORIES, JOB_TYPES, SEEKER_SKILL_OPTIONS } from "@/theme/tokens";
import { hapticSuccess } from "@/lib/haptics";
import type { JobType } from "@/theme/tokens";
import { clsx } from "clsx";

const NUMERIC = /^\d+(\.\d{1,2})?$/;

export default function PostJob() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { state, postJob, showToast } = useApp();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [jobType, setJobType] = useState<JobType>("full-time");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [salaryUnit, setSalaryUnit] = useState<"yr" | "hr">("yr");
  const [location, setLocation] = useState("Manchester");
  const [distanceKm, setDistanceKm] = useState("1");
  const [immediateStart, setImmediateStart] = useState(false);
  const [benefits, setBenefits] = useState("");
  const [requirements, setRequirements] = useState("");
  const [error, setError] = useState<string | null>(null);

  const skillPool = useMemo(() => {
    const fromJobs = new Set<string>();
    state.jobs.forEach((j) => j.skills.forEach((s) => fromJobs.add(s)));
    return [...new Set([...fromJobs, ...SEEKER_SKILL_OPTIONS])];
  }, [state.jobs]);

  const toggleSkill = (s: string) =>
    setSkills((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));

  const submit = () => {
    setError(null);
    if (!title.trim()) return setError("Add a job title.");
    if (!category) return setError("Choose a category.");
    if (description.trim().length < 30) return setError("Describe the role in 30+ characters.");
    if (!NUMERIC.test(salaryMin) || !NUMERIC.test(salaryMax)) return setError("Enter valid salary amounts.");
    if (Number(salaryMax) <= Number(salaryMin)) return setError("Max salary must be above min salary.");
    if (skills.length === 0) return setError("Add at least one skill.");
    if (!NUMERIC.test(distanceKm)) return setError("Enter a valid distance (km).");

    hapticSuccess();
    postJob({
      title: title.trim(),
      category,
      description: description.trim(),
      skills,
      salaryMin: Number(salaryMin),
      salaryMax: Number(salaryMax),
      salaryUnit,
      location: location.trim(),
      distanceKm: Number(distanceKm),
      jobType,
      immediateStart,
      benefits: benefits.split(",").map((b) => b.trim()).filter(Boolean),
      requirements: requirements.split(",").map((r) => r.trim()).filter(Boolean),
    });
    showToast("Vacancy posted", "checkmark-circle");
    router.back();
  };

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
        <Text className="text-[15px] font-bold text-ink">Post a vacancy</Text>
        <View className="w-10" />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <Field label="Job title" value={title} onChangeText={setTitle} placeholder="e.g. Senior Barista" autoCapitalize="words" />

          <Text className="mb-2 mt-5 px-1 text-[13px] font-medium text-ink-2">Category</Text>
          <View className="flex-row flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
            ))}
          </View>

          <Text className="mb-2 mt-5 px-1 text-[13px] font-medium text-ink-2">Type</Text>
          <View className="flex-row flex-wrap gap-2">
            {JOB_TYPES.map((t) => (
              <Chip
                key={t}
                label={t === "full-time" ? "Full-time" : t === "part-time" ? "Part-time" : "Gig / Flex"}
                selected={jobType === t}
                onPress={() => setJobType(t)}
              />
            ))}
          </View>

          <View className="mt-5">
            <Field label="Description" value={description} onChangeText={setDescription} placeholder="What will the candidate do?" multiline />
          </View>

          <Text className="mb-2 mt-5 px-1 text-[13px] font-medium text-ink-2">
            Skills <Text className="text-coral">({skills.length} selected)</Text>
          </Text>
          <View className="flex-row flex-wrap gap-2">
            {skillPool.map((s) => (
              <Chip key={s} label={s} selected={skills.includes(s)} onPress={() => toggleSkill(s)} />
            ))}
          </View>

          <View className="mt-5">
            <Text className="mb-2 px-1 text-[13px] font-medium text-ink-2">Salary</Text>
            <View className="flex-row items-center gap-3">
              <View className="flex-1">
                <Field value={salaryMin} onChangeText={setSalaryMin} placeholder="Min" keyboardType="numeric" />
              </View>
              <Text className="text-ink-3">â€“</Text>
              <View className="flex-1">
                <Field value={salaryMax} onChangeText={setSalaryMax} placeholder="Max" keyboardType="numeric" />
              </View>
            </View>
            <View className="mt-2 flex-row gap-2">
              {(["yr", "hr"] as const).map((u) => (
                <Chip key={u} label={u === "yr" ? "Per year" : "Per hour"} selected={salaryUnit === u} onPress={() => setSalaryUnit(u)} />
              ))}
            </View>
          </View>

          <View className="mt-5 flex-row gap-3">
            <View className="flex-1">
              <Field label="Location" value={location} onChangeText={setLocation} placeholder="Manchester" autoCapitalize="words" />
            </View>
            <View className="w-28">
              <Field label="Distance (km)" value={distanceKm} onChangeText={setDistanceKm} placeholder="1" keyboardType="numeric" />
            </View>
          </View>

          <View className="mt-5">
            <Toggle
              value={immediateStart}
              onChange={setImmediateStart}
              label="Immediate start"
              subtitle="Tick if the role needs someone right away"
            />
          </View>

          <View className="mt-5">
            <Field
              label="Benefits (comma separated)"
              value={benefits}
              onChangeText={setBenefits}
              placeholder="Free meals, 28 days holiday"
            />
          </View>

          <View className="mt-5">
            <Field
              label="Requirements (comma separated)"
              value={requirements}
              onChangeText={setRequirements}
              placeholder="2+ years experience, HACCP"
            />
          </View>

          {error ? <Text className="mt-4 text-[13px] font-medium text-rose">{error}</Text> : null}

          <PillButton
            label="Post vacancy"
            icon="checkmark-circle-outline"
            onPress={submit}
            className="mt-6"
            variant="indigo"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
