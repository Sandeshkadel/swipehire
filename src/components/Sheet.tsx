import React, { useEffect } from "react";
import { Modal, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { View, Text, Pressable } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";

interface SheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  height?: number;
  full?: boolean;
}

export function Sheet({ visible, onClose, title, children, height = 480, full }: SheetProps) {
  const insets = useSafeAreaInsets();
  const y = useSharedValue(700);
  const backdrop = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      y.set(withSpring(0, SPRING.sheet));
      backdrop.set(withTiming(1, { duration: 220 }));
    } else {
      y.set(withTiming(700, { duration: 200 }));
      backdrop.set(withTiming(0, { duration: 180 }));
    }
  }, [visible]);

  const drag = Gesture.Pan()
    .enabled(visible)
    .onUpdate((e) => {
      y.set(Math.max(0, e.translationY));
    })
    .onEnd((e) => {
      if (e.translationY > 120 || e.velocityY > 900) {
        y.set(withTiming(700, { duration: 200 }));
        onClose();
      } else {
        y.set(withSpring(0, SPRING.sheet));
      }
    });

  const contentStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: y.get() }],
  }));
  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdrop.get(),
  }));

  return (
    <Modal
      transparent
      visible={visible}
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View className="flex-1" style={{ backgroundColor: "rgba(8,8,14,0.5)" }}>
        <Animated.View className="flex-1" style={backdropStyle}>
          <Pressable className="flex-1" onPress={onClose} accessibilityLabel="Close" />
        </Animated.View>
        <GestureDetector gesture={drag}>
          <Animated.View
            className="absolute bottom-0 left-0 right-0 overflow-hidden rounded-t-[30px] border-t border-line bg-surface-strong"
            style={[
              contentStyle,
              { height: full ? "92%" : height, paddingBottom: insets.bottom + 12 },
            ]}
          >
            <View className="absolute inset-0 bg-surface-strong" />
            <View className="relative flex-1">
              <View className="mb-3 mt-3 h-1 w-11 self-center rounded-full bg-ink-3 opacity-50" />
              {title ? (
                <View className="mb-2 flex-row items-center justify-between px-6">
                  <Text className="text-[17px] font-bold text-ink">{title}</Text>
                  <Pressable onPress={onClose} className="rounded-full bg-hair p-2" accessibilityLabel="Close sheet">
                    <Text className="text-[13px] text-ink-2">Close</Text>
                  </Pressable>
                </View>
              ) : null}
              <View className="flex-1 px-5 pb-2">{children}</View>
            </View>
          </Animated.View>
        </GestureDetector>
      </View>
      {Platform.OS === "web" ? null : null}
    </Modal>
  );
}
