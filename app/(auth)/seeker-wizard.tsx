import React, { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Field } from "@/components/Field";
import { PillButton, ScalePressable } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { SegmentedProgress, StepBadge } from "@/components/SegmentedProgress";
import { useApp } from "@/store/AppStore";
import { SEEKER_SKILL_OPTIONS } from "@/theme/tokens";
import type { EducationEntry, ExperienceEntry, ProjectEntry } from "@/store/types";
import { uid } from "@/lib/utils";
import { clsx } from "clsx";

const STEPS = 4;

export default function SeekerWizard() {
  const insets = useSafeAreaInsets();
  const { currentUser, saveStep, state } = useApp();
  const seed = currentUser?.seeker;

  const [step, setStep] = useState(0);
  const [name, setName] = useState(seed?.name ?? "");
  const [dob, setDob] = useState(seed?.dob ?? "");
  const [experience, setExperience] = useState<ExperienceEntry[]>(
    seed?.experience?.length ? seed.experience : [blankExp(), blankExp()],
  );
  const [projects, setProjects] = useState<ProjectEntry[]>(seed?.projects?.length ? seed.projects : []);
  const [skills, setSkills] = useState<string[]>(seed?.skills ?? []);
  const [bio, setBio] = useState(seed?.bio ?? "");
  const [headline, setHeadline] = useState(seed?.headline ?? "");
  const [education, setEducation] = useState<EducationEntry[]>(
    seed?.education?.length ? seed.education : [blankEdu()],
  );
  const [error, setError] = useState<string | null>(null);

  const skillPool = useMemo(() => {
    const fromJobs = new Set<string>();
    state.jobs.forEach((j) => j.skills.forEach((s) => fromJobs.add(s)));
    return [...new Set([...SEEKER_SKILL_OPTIONS, ...fromJobs])];
  }, [state.jobs]);

  const canNext = (): string | null => {
    if (step === 0) {
      if (!name.trim()) return "Add your full name.";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return "Enter your date of birth (YYYY-MM-DD).";
    }
    if (step === 1) {
      const filled = experience.filter((e) => e.role && e.company);
      if (filled.length === 0) return "Add at least one role.";
    }
    if (step === 2) {
      if (!headline.trim()) return "Add a headline.";
      if (bio.trim().length < 30) return "Tell us a little more (30+ characters).";
      if (skills.length < 3) return "Select at least 3 skills.";
    }
    if (step === 3) {
      const filled = education.filter((e) => e.institution && e.qualification);
      if (filled.length === 0) return "Add at least one qualification.";
    }
    return null;
  };

  const persist = (nextStep: number) => {
    saveStep(nextStep, {
      onboardingStep: nextStep,
      seeker: {
        name: name.trim(),
        dob,
        headline: headline.trim(),
        bio: bio.trim(),
        skills,
        experience: experience.filter((e) => e.role || e.company),
        projects: projects.filter((p) => p.title || p.description),
        education: education.filter((e) => e.institution || e.qualification),
      },
    });
  };

  const next = () => {
    const err = canNext();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    persist(step + 1);
    if (step === STEPS - 1) {
      saveStep(STEPS, { profileComplete: true });
      return;
    }
    setStep((s) => s + 1);
  };

  const updateExp = (i: number, patch: Partial<ExperienceEntry>) =>
    setExperience((xs) => xs.map((x, idx) => (idx === i ? { ...x, ...patch } : x)));

  const updateEdu = (i: number, patch: Partial<EducationEntry>) =>
    setEducation((xs) => xs.map((x, idx) => (idx === i ? { ...x, ...patch } : x)));

  const toggleSkill = (s: string) =>
    setSkills((xs) => (xs.includes(s) ? xs.filter((x) => x !== s) : [...xs, s]));

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} className="flex-1">
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingTop: insets.top + 20, paddingHorizontal: 24, paddingBottom: 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-row items-center justify-between">
            <Pressable
              onPress={() => (step === 0 ? null : setStep((s) => s - 1))}
              className={clsx("rounded-full border border-line bg-surface p-2.5", step === 0 && "opacity-0")}
              accessibilityLabel="Previous step"
            >
              <Ionicons name="chevron-back" size={20} color="#171720" />
            </Pressable>
            <StepBadge step={step + 1} total={STEPS} />
            <View className="w-10" />
          </View>

          <SegmentedProgress total={STEPS} current={step} />

          <Text className="mt-6 text-[26px] leading-8 font-extrabold tracking-tight text-ink">
            {step === 0 && "Who are we swiping for?"}
            {step === 1 && "Your experience"}
            {step === 2 && "Show off your skills"}
            {step === 3 && "Education & review"}
          </Text>
          <Text className="mt-1.5 text-[14px] leading-5 text-ink-2">
            {step === 0 && "Start with the basics â€” it takes less than a minute."}
            {step === 1 && "Add recent roles and projects so employers know what you've done."}
            {step === 2 && "Pick skills you genuinely have â€” they power your matching."}
            {step === 3 && "Add qualifications, then review your profile."}
          </Text>

          <View className="mt-6 gap-4">
            {step === 0 ? (
              <>
                <Field label="Full name" value={name} onChangeText={setName} placeholder="Alex Rivera" autoCapitalize="words" />
                <Field
                  label="Date of birth"
                  value={dob}
                  onChangeText={setDob}
                  placeholder="1996-04-12"
                  info="Used to verify you're the right age for roles. Never shown publicly."
                />
              </>
            ) : null}

            {step === 1 ? (
              <>
                <Text className="text-[15px] font-bold text-ink">Work experience</Text>
                {experience.map((e, i) => (
                  <View key={i} className="gap-3 rounded-3xl border border-line bg-surface p-4">
                    <Field label="Role" value={e.role} onChangeText={(t) => updateExp(i, { role: t })} placeholder="e.g. Barista" />
                    <Field label="Company" value={e.company} onChangeText={(t) => updateExp(i, { company: t })} placeholder="e.g. Costa Coffee" />
                    <Field label="Duration" value={e.duration} onChangeText={(t) => updateExp(i, { duration: t })} placeholder="e.g. 2022â€“Now" />
                  </View>
                ))}
                <ScalePressable
                  onPress={() => setExperience((xs) => [...xs, blankExp()])}
                  className="flex-row items-center justify-center rounded-3xl border border-dashed border-line-strong py-3"
                >
                  <Ionicons name="add" size={18} color="#5B5FEF" style={{ marginRight: 6 }} />
                  <Text className="text-[13.5px] font-semibold text-indigo-deep">Add another role</Text>
                </ScalePressable>

                <Text className="mt-2 text-[15px] font-bold text-ink">Projects</Text>
                {projects.map((p, i) => (
                  <View key={i} className="gap-3 rounded-3xl border border-line bg-surface p-4">
                    <Field label="Project" value={p.title} onChangeText={(t) => setProjects((xs) => xs.map((x, idx) => (idx === i ? { ...x, title: t } : x)))} placeholder="e.g. Till training refresh" />
                    <Field label="What you did" value={p.description} onChangeText={(t) => setProjects((xs) => xs.map((x, idx) => (idx === i ? { ...x, description: t } : x)))} placeholder="One or two lines" multiline />
                  </View>
                ))}
                {projects.length < 2 ? (
                  <ScalePressable
                    onPress={() => setProjects((xs) => [...xs, { id: uid(), title: "", description: "" }])}
                    className="flex-row items-center justify-center rounded-3xl border border-dashed border-line-strong py-3"
                  >
                    <Ionicons name="add" size={18} color="#5B5FEF" style={{ marginRight: 6 }} />
                    <Text className="text-[13.5px] font-semibold text-indigo-deep">Add a project</Text>
                  </ScalePressable>
                ) : null}
              </>
            ) : null}

            {step === 2 ? (
              <>
                <Field label="Headline" value={headline} onChangeText={setHeadline} placeholder="e.g. Hospitality & customer service" autoCapitalize="sentences" />
                <Field
                  label="Bio"
                  value={bio}
                  onChangeText={setBio}
                  placeholder="Tell employers who you are in a few sentencesâ€¦"
                  multiline
                />
                <View>
                  <Text className="mb-2 px-1 text-[13px] font-medium text-ink-2">
                    Skills <Text className="text-coral">({skills.length} selected)</Text>
                  </Text>
                  <View className="flex-row flex-wrap gap-2">
                    {skillPool.map((s) => (
                      <Chip key={s} label={s} selected={skills.includes(s)} onPress={() => toggleSkill(s)} />
                    ))}
                  </View>
                </View>
              </>
            ) : null}

            {step === 3 ? (
              <>
                {education.map((e, i) => (
                  <View key={i} className="gap-3 rounded-3xl border border-line bg-surface p-4">
                    <Field label="Institution" value={e.institution} onChangeText={(t) => updateEdu(i, { institution: t })} placeholder="e.g. Manchester College" />
                    <Field label="Qualification" value={e.qualification} onChangeText={(t) => updateEdu(i, { qualification: t })} placeholder="e.g. NVQ Hospitality" />
                    <Field label="Year" value={e.year} onChangeText={(t) => updateEdu(i, { year: t })} placeholder="e.g. 2020" />
                  </View>
                ))}
                {education.length < 2 ? (
                  <ScalePressable
                    onPress={() => setEducation((xs) => [...xs, { id: uid(), institution: "", qualification: "", year: "" }])}
                    className="flex-row items-center justify-center rounded-3xl border border-dashed border-line-strong py-3"
                  >
                    <Ionicons name="add" size={18} color="#5B5FEF" style={{ marginRight: 6 }} />
                    <Text className="text-[13.5px] font-semibold text-indigo-deep">Add qualification</Text>
                  </ScalePressable>
                ) : null}

                <View className="mt-2 rounded-3xl bg-surface-strong p-5" style={{ borderWidth: 1, borderColor: "rgba(20,20,40,0.08)" }}>
                  <Text className="mb-3 text-[15px] font-bold text-ink">Profile preview</Text>
                  <Text className="text-[17px] font-extrabold text-ink">{name || "Your name"}</Text>
                  <Text className="text-[13px] font-medium text-indigo-deep">{headline || "Your headline"}</Text>
                  <Text className="mt-2 text-[12.5px] leading-4 text-ink-2" numberOfLines={3}>{bio || "Your bioâ€¦"}</Text>
                  <View className="mt-3 flex-row flex-wrap gap-1.5">
                    {skills.slice(0, 6).map((s) => (
                      <View key={s} className="rounded-full bg-coral-soft px-2.5 py-1">
                        <Text className="text-[11px] font-semibold text-coral-deep">{s}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </>
            ) : null}
          </View>

          {error ? <Text className="mt-4 text-[13px] font-medium text-rose">{error}</Text> : null}

          <PillButton
            label={step === STEPS - 1 ? "Finish & start swiping" : "Continue"}
            icon={step === STEPS - 1 ? "checkmark-circle-outline" : "arrow-forward"}
            onPress={next}
            className="mt-6"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function blankExp(): ExperienceEntry {
  return { id: uid(), role: "", company: "", duration: "" };
}
function blankEdu(): EducationEntry {
  return { id: uid(), institution: "", qualification: "", year: "" };
}
