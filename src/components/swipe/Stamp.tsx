import React from "react";
import { View, Text } from "@/tw";

interface DeckStampProps {
  label: string;
  color: string;
  soft?: string;
}

export function DeckStamp({ label, color, soft = "transparent" }: DeckStampProps) {
  return (
    <View
      className="rounded-2xl border-[3px] px-5 py-2"
      style={{ borderColor: color, backgroundColor: soft }}
    >
      <Text
        style={{ color, letterSpacing: 4 }}
        className="text-[26px] font-black uppercase leading-none"
      >
        {label}
      </Text>
    </View>
  );
}

export function ApplyStamp() {
  return <DeckStamp label="Apply" color="#FF5A5F" />;
}

export function SkipStamp() {
  return <DeckStamp label="Skip" color="#9696A8" />;
}

export function HireStamp() {
  return <DeckStamp label="Hire" color="#2FD193" />;
}

export function PassStamp() {
  return <DeckStamp label="Pass" color="#9696A8" />;
}
