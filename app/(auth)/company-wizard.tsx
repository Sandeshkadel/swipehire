import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Field } from "@/components/Field";
import { PillButton } from "@/components/Button";
import { SegmentedProgress, StepBadge } from "@/components/SegmentedProgress";
import { useApp } from "@/store/AppStore";
import { clsx } from "clsx";

const STEPS = 3;

export default function CompanyWizard() {
  const insets = useSafeAreaInsets();
  const { currentUser, saveStep } = useApp();
  const seed = currentUser?.company;

  const [step, setStep] = useState(0);
  const [name, setName] = useState(seed?.name ?? "");
  const [incorporationDate, setIncorporationDate] = useState(seed?.incorporationDate ?? "");
  const [phone, setPhone] = useState(seed?.phone ?? "");
  const [email, setEmail] = useState(seed?.email ?? "");
  const [location, setLocation] = useState(seed?.location ?? "Manchester");
  const [ownerName, setOwnerName] = useState(seed?.ownerName ?? "");
  const [ownerTitle, setOwnerTitle] = useState(seed?.ownerTitle ?? "");
  const [website, setWebsite] = useState(seed?.website ?? "");
  const [error, setError] = useState<string | null>(null);

  const canNext = (): string | null => {
    if (step === 0) {
      if (!name.trim()) return "Add your business name.";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(incorporationDate)) return "Enter incorporation date (YYYY-MM-DD).";
    }
    if (step === 1) {
      if (phone.replace(/\D/g, "").length < 7) return "Add a valid business phone number.";
      if (!/^\S+@\S+\.\S{2,}$/.test(email)) return "Add a valid business email.";
      if (!location.trim()) return "Add your business location.";
    }
    if (step === 2) {
      if (!ownerName.trim()) return "Add the owner's name.";
      if (!ownerTitle.trim()) return "Add the owner's title.";
    }
    return null;
  };

  const persist = (nextStep: number) => {
    saveStep(nextStep, {
      onboardingStep: nextStep,
      company: {
        name: name.trim(),
        incorporationDate,
        phone: phone.trim(),
        email: email.trim(),
        location: location.trim(),
        ownerName: ownerName.trim(),
        ownerTitle: ownerTitle.trim(),
        website: website.trim(),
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
            {step === 0 && "Your business"}
            {step === 1 && "Contact details"}
            {step === 2 && "Who's in charge"}
          </Text>
          <Text className="mt-1.5 text-[14px] leading-5 text-ink-2">
            {step === 0 && "Tell candidates who they'd be working for."}
            {step === 1 && "How candidates reach you and where you're based."}
            {step === 2 && "Ownership details help us verify your business."}
          </Text>

          <View className="mt-6 gap-4">
            {step === 0 ? (
              <>
                <Field label="Business name" value={name} onChangeText={setName} placeholder="e.g. Harbor & Vine Hospitality" autoCapitalize="words" />
                <Field
                  label="Incorporation date"
                  value={incorporationDate}
                  onChangeText={setIncorporationDate}
                  placeholder="2018-06-01"
                  info="Used for verification. Never shown publicly."
                />
              </>
            ) : null}

            {step === 1 ? (
              <>
                <Field label="Business phone" value={phone} onChangeText={setPhone} placeholder="+44 161 555 0134" keyboardType="phone-pad" />
                <Field label="Business email" value={email} onChangeText={setEmail} placeholder="hello@business.co.uk" autoCapitalize="none" keyboardType="email-address" />
                <Field label="Location" value={location} onChangeText={setLocation} placeholder="Manchester, Castlefield" autoCapitalize="words" />
              </>
            ) : null}

            {step === 2 ? (
              <>
                <Field label="Owner name" value={ownerName} onChangeText={setOwnerName} placeholder="Jordan Whitmore" autoCapitalize="words" />
                <Field label="Owner title" value={ownerTitle} onChangeText={setOwnerTitle} placeholder="Founder & Director" autoCapitalize="words" />
                <Field label="Website (optional)" value={website} onChangeText={setWebsite} placeholder="harborandvine.co.uk" autoCapitalize="none" keyboardType="url" />
              </>
            ) : null}
          </View>

          {error ? <Text className="mt-4 text-[13px] font-medium text-rose">{error}</Text> : null}

          <PillButton
            label={step === STEPS - 1 ? "Finish & start hiring" : "Continue"}
            icon={step === STEPS - 1 ? "checkmark-circle-outline" : "arrow-forward"}
            onPress={next}
            className="mt-6"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
