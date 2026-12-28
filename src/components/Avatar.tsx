import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { View, Text } from "@/tw";
import { AVATAR_GRADIENTS } from "@/theme/tokens";
import { hashNum, initials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  size?: number;
  hue?: number;
  style?: StyleProp<ViewStyle>;
  square?: boolean;
}

export function Avatar({ name, size = 44, hue, style, square }: AvatarProps) {
  const h = hue ?? hashNum(name);
  const [c1, c2] = AVATAR_GRADIENTS[h % AVATAR_GRADIENTS.length];
  const radius = square ? size * 0.28 : size / 2;
  return (
    <View style={[{ width: size, height: size, borderRadius: radius, overflow: "hidden" }, style]}>
      <LinearGradient
        colors={[c1, c2]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
      >
        <Text style={{ color: "#fff", fontSize: size * 0.36, fontWeight: "700" }}>{initials(name)}</Text>
      </LinearGradient>
    </View>
  );
}

export function CompanyLogo({ name, size = 40, hue, style }: AvatarProps) {
  return <Avatar name={name} size={size} hue={hue} square style={style} />;
}

export function VerifiedBadge({ compact = false }: { compact?: boolean }) {
  return (
    <View className="flex-row items-center rounded-full bg-indigo px-1.5 py-0.5">
      <Ionicons name="checkmark" size={compact ? 9 : 11} color="#fff" />
      {!compact ? <Text className="ml-0.5 text-[10px] font-bold text-white">Verified</Text> : null}
    </View>
  );
}
