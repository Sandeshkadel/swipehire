import React, { useMemo, useRef, useState } from "react";
import { FlatList, KeyboardAvoidingView, Platform, TextInput as RNTextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, Pressable, TextInput } from "@/tw";
import { GradientBackdrop } from "@/components/GradientBackdrop";
import { Avatar, CompanyLogo } from "@/components/Avatar";
import { useApp } from "@/store/AppStore";
import { timeGroup, timeShort } from "@/lib/utils";
import { clsx } from "clsx";
import type { Message } from "@/store/types";

export default function Chat() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const params = useLocalSearchParams<{ id: string }>();
  const { state, currentUser, sendMessage } = useApp();
  const me = currentUser;
  const [draft, setDraft] = useState("");
  const inputRef = useRef<RNTextInput | null>(null);

  const app = state.applications.find((a) => a.id === params.id);
  const job = app ? state.jobs.find((j) => j.id === app.jobId) : null;

  const isSeeker = me?.role === "seeker";
  const counterpart = useMemo(() => {
    if (!app) return null;
    if (isSeeker) {
      const company = state.users[app.companyId];
      return company ? { name: company.company?.name ?? "Company", avatar: <CompanyLogo name={company.company?.name ?? "Company"} size={40} /> } : null;
    }
    const candidate = state.candidates[app.seekerId];
    return candidate
      ? { name: candidate.name, avatar: <Avatar name={candidate.name} size={40} /> }
      : null;
  }, [app, isSeeker, state.users, state.candidates]);

  const messages = useMemo(() => {
    const raw = state.threads[app?.id ?? ""] ?? [];
    return [...raw].sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime());
  }, [state.threads, app?.id]);

  const send = () => {
    const text = draft.trim();
    if (!text || !app || !me) return;
    sendMessage(app.id, me.id, text);
    setDraft("");
    inputRef.current?.focus();
  };

  const grouped = useMemo(() => {
    const out: { title: string; items: Message[] }[] = [];
    for (const m of messages) {
      const g = timeGroup(m.at);
      const last = out[out.length - 1];
      if (last && last.title === g) last.items.push(m);
      else out.push({ title: g, items: [m] });
    }
    return out;
  }, [messages]);

  return (
    <View className="flex-1 bg-bg">
      <GradientBackdrop />
      <View className="flex-row items-center justify-between px-5" style={{ paddingTop: insets.top + 12 }}>
        <Pressable
          onPress={() => router.back()}
          className="rounded-full border border-line bg-surface p-2.5"
          accessibilityLabel="Back"
          hitSlop={10}
        >
          <Ionicons name="chevron-back" size={20} color="#171720" />
        </Pressable>
        <View className="flex-1 items-center">
          {counterpart?.avatar}
          <Text className="mt-0.5 max-w-[220px] text-[14px] font-bold text-ink" numberOfLines={1}>
            {counterpart?.name}
          </Text>
          <Text className="text-[11px] text-ink-3">{job?.title}</Text>
        </View>
        <View className="w-10" />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
        keyboardVerticalOffset={0}
      >
        <FlatList
          data={[...grouped].reverse()}
          keyExtractor={(g, i) => `${g.title}-${i}`}
          inverted
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ padding: 16, paddingTop: 24, gap: 4 }}
          renderItem={({ item }) => (
            <View>
              <View className="mb-1.5 mt-2 self-center">
                <Text className="text-[10.5px] font-semibold text-ink-3">{item.title}</Text>
              </View>
              {item.items.map((m) => {
                const mine = m.fromId === me?.id;
                const system = m.system;
                if (system) {
                  return (
                    <View key={m.id} className="my-1 self-center">
                      <View className="rounded-full bg-hair px-3 py-1">
                        <Text className="text-[10.5px] font-medium text-ink-2">{m.text}</Text>
                      </View>
                    </View>
                  );
                }
                return (
                  <View key={m.id} className={clsx("mb-1 max-w-[80%]", mine ? "self-end" : "self-start")}>
                    <View
                      className={clsx(
                        "rounded-3xl px-4 py-2.5",
                        mine ? "rounded-br-md bg-coral" : "rounded-bl-md border border-line bg-surface",
                      )}
                    >
                      <Text className={clsx("text-[14px] leading-5", mine ? "text-white" : "text-ink")}>
                        {m.text}
                      </Text>
                    </View>
                    <Text className={clsx("mt-0.5 text-[10px] text-ink-3", mine ? "text-right" : "text-left")}>
                      {timeShort(m.at)}
                    </Text>
                  </View>
                );
              })}
            </View>
          )}
        />

        <View
          className="flex-row items-center gap-2 border-t border-line bg-surface-strong px-4 pt-3"
          style={{ paddingBottom: insets.bottom + 12 }}
        >
          <View className="flex-1 flex-row items-center rounded-full border border-line bg-surface px-4">
            <TextInput
              ref={inputRef}
              value={draft}
              onChangeText={setDraft}
              placeholder="Type a messageâ€¦"
              placeholderClassName="text-ink-3"
              className="flex-1 py-3 text-[14px] text-ink"
              style={{ outlineWidth: 0 }}
              onSubmitEditing={send}
              returnKeyType="send"
            />
          </View>
          <Pressable
            onPress={send}
            disabled={!draft.trim()}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            className="h-12 w-12 items-center justify-center rounded-full bg-coral disabled:opacity-40"
          >
            <Ionicons name="arrow-up" size={22} color="#fff" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
