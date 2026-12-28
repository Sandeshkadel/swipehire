import React, { useState } from "react";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Chip } from "@/components/Chip";
import { PillButton } from "@/components/Button";
import { OTPInput } from "@/components/OTPInput";
import { useApp } from "@/store/AppStore";
import { maskPhone } from "@/lib/utils";
import { hapticSuccess } from "@/lib/haptics";
import { clsx } from "clsx";

const TEST_OTP = "123456";

export default function Verification() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { currentUser, setVerification, showToast } = useApp();
  const me = currentUser;
  const [step, setStep] = useState(0);
  const [docType, setDocType] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isCompany = me?.role === "company";
  const docOptions = isCompany
    ? ["Company registration", "VAT certificate", "Bank letter"]
    : ["Passport", "Driving licence", "National ID"];
  const phone = isCompany
    ? me?.company?.phone ?? "+44 161 555 0134"
    : me?.identity.kind === "phone"
      ? me.identity.value
      : "+44 7700 900 421";

  const goStep2 = () => {
    if (!docType) return setError("Select a document type to continue.");
    setError(null);
    setStep(1);
  };

  const submitOtp = () => {
    if (!codeSent) return setError("Send the code first.");
    if (otp.length !== 6) return setError("Enter the 6-digit code.");
    if (otp !== TEST_OTP) return setError("That code doesn't match. Try again.");
    hapticSuccess();
    setVerification("pending");
    setStep(2);
  };

  const approveNow = () => {
    hapticSuccess();
    setVerification("verified");
    showToast("You're verified!", "shield-checkmark");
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
        <Text className="text-[15px] font-bold text-ink">Verification</Text>
        <View className="w-10" />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {step === 0 ? (
          <>
            <View className="items-center pt-4">
              <View className="h-16 w-16 items-center justify-center rounded-[24px] bg-indigo-soft">
                <Ionicons name="id-card-outline" size={32} color="#5B5FEF" />
              </View>
              <Text className="mt-4 text-center text-[22px] font-extrabold tracking-tight text-ink">
                {isCompany ? "Verify your business" : "Verify your identity"}
              </Text>
              <Text className="mt-2 text-center text-[14px] leading-5 text-ink-2">
                Takes about 2 minutes. Your info is only used to keep SwipeHire trusted.
              </Text>
            </View>

            <Text className="mb-2 mt-6 px-1 text-[13px] font-medium text-ink-2">Document type</Text>
            <View className="flex-row flex-wrap gap-2">
              {docOptions.map((d) => (
                <Chip key={d} label={d} selected={docType === d} onPress={() => setDocType(d)} />
              ))}
            </View>

            <Pressable
              onPress={() => setUploaded(true)}
              className={clsx(
                "mt-4 flex-row items-center justify-center rounded-3xl border border-dashed py-8",
                uploaded ? "border-mint/50 bg-mint-soft" : "border-line-strong bg-surface",
              )}
              accessibilityRole="button"
              accessibilityLabel="Upload photo"
            >
              {uploaded ? (
                <>
                  <Ionicons name="checkmark-circle" size={22} color="#2FD193" style={{ marginRight: 8 }} />
                  <Text className="text-[14px] font-semibold text-[#1b9a6b]">Photo uploaded â€” looks good</Text>
                </>
              ) : (
                <>
                  <Ionicons name="camera-outline" size={22} color="#5B5FEF" style={{ marginRight: 8 }} />
                  <Text className="text-[14px] font-semibold text-indigo-deep">Upload a clear photo</Text>
                </>
              )}
            </Pressable>

            {error ? <Text className="mt-4 text-[13px] font-medium text-rose">{error}</Text> : null}

            <PillButton
              label="Continue"
              icon="arrow-forward"
              onPress={goStep2}
              disabled={!uploaded}
              className="mt-6"
            />
            <Text className="mt-3 text-center text-[11.5px] text-ink-3">
              Step 1 of 2 Â· then a quick OTP check
            </Text>
          </>
        ) : null}

        {step === 1 ? (
          <>
            <View className="items-center pt-4">
              <View className="h-16 w-16 items-center justify-center rounded-[24px] bg-mint-soft">
                <Ionicons name="phone-portrait-outline" size={32} color="#2FD193" />
              </View>
              <Text className="mt-4 text-center text-[22px] font-extrabold tracking-tight text-ink">
                Confirm your number
              </Text>
              <Text className="mt-2 text-center text-[14px] leading-5 text-ink-2">
                We'll send a 6-digit code to {maskPhone(phone)}.
              </Text>
            </View>

            <PillButton
              label={codeSent ? "Code sent âœ“" : "Send code"}
              variant="secondary"
              icon="paper-plane-outline"
              onPress={() => {
                setCodeSent(true);
                setError(null);
              }}
              disabled={codeSent}
              className="mt-6"
            />

            <View className="mt-6">
              <OTPInput
                value={otp}
                onChange={setOtp}
                onComplete={submitOtp}
                error={!!error}
                testCode={codeSent ? TEST_OTP : undefined}
              />
            </View>

            {error ? <Text className="mt-3 text-[13px] font-medium text-rose">{error}</Text> : null}

            <PillButton label="Verify & submit" icon="shield-checkmark" onPress={submitOtp} disabled={otp.length !== 6} className="mt-6" />
            <Text className="mt-3 text-center text-[11.5px] text-ink-3">
              Step 2 of 2 Â· review usually takes under 24 hrs
            </Text>
          </>
        ) : null}

        {step === 2 ? (
          <View className="items-center pt-8">
            <View className="h-20 w-20 items-center justify-center rounded-[28px] bg-indigo-soft">
              <Ionicons name="hourglass-outline" size={38} color="#5B5FEF" />
            </View>
            <Text className="mt-5 text-center text-[22px] font-extrabold tracking-tight text-ink">
              Verification submitted
            </Text>
            <Text className="mt-2 text-center text-[14px] leading-5 text-ink-2">
              Our team will review your details within ~24 hrs. Your drafts are saved and will go live the moment you're approved.
            </Text>
            <View className="mt-8 w-full gap-3">
              <PillButton label="Demo: approve instantly" variant="success" icon="flash" onPress={approveNow} />
              <PillButton label="Back to browsing" variant="secondary" onPress={() => router.back()} />
            </View>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}
