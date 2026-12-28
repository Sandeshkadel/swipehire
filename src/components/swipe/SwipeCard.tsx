import React, { useEffect } from "react";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { clamp, interpolate, runOnJS, useAnimatedStyle, useReducedMotion, useSharedValue, withSpring } from "react-native-reanimated";
import { View } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";

const DEPTH_SCALE = [1, 0.945, 0.9];
const DEPTH_TY = [0, 10, 20];

interface SwipeCardProps {
  depth: number;
  width: number;
  isTop: boolean;
  onSwiped: (dir: "left" | "right") => void;
  onInfo: () => void;
  stampRight?: React.ReactNode;
  stampLeft?: React.ReactNode;
  children: React.ReactNode;
}

export function SwipeCard({
  depth,
  width,
  isTop,
  onSwiped,
  onInfo,
  stampRight,
  stampLeft,
  children,
}: SwipeCardProps) {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const like = useSharedValue(0);
  const nope = useSharedValue(0);
  const baseScale = useSharedValue(DEPTH_SCALE[depth] ?? 1);
  const baseTy = useSharedValue(DEPTH_TY[depth] ?? 0);
  const reduced = useReducedMotion();

  useEffect(() => {
    baseScale.set(withSpring(DEPTH_SCALE[depth] ?? 1, SPRING.card));
    baseTy.set(withSpring(DEPTH_TY[depth] ?? 0, SPRING.card));
  }, [depth]);

  const threshold = width * 0.35;
  const stampThreshold = width * 0.2;

  const snapBack = () => {
    tx.set(withSpring(0, { ...SPRING.snap, velocity: 0 }));
    ty.set(withSpring(0, { ...SPRING.snap, velocity: 0 }));
  };

  const finishSwipe = (dir: "left" | "right") => {
    const target = dir === "right" ? width * 1.6 : -width * 1.6;
    if (reduced) {
      runOnJS(onSwiped)(dir);
      return;
    }
    tx.set(
      withSpring(
        target,
        { ...SPRING.fly, velocity: dir === "right" ? 1200 : -1200 },
        (finished) => {
          if (finished) runOnJS(onSwiped)(dir);
        },
      ),
    );
  };

  const pan = Gesture.Pan()
    .enabled(isTop)
    .onUpdate((e) => {
      tx.set(e.translationX);
      ty.set(e.translationY);
      like.set(clamp(e.translationX / stampThreshold, 0, 1));
      nope.set(clamp(-e.translationX / stampThreshold, 0, 1));
    })
    .onEnd((e) => {
      const dx = Math.abs(e.translationX);
      const dy = Math.abs(e.translationY);
      if (e.translationX > threshold && dx > dy) {
        like.set(1);
        finishSwipe("right");
      } else if (e.translationX < -threshold && dx > dy) {
        nope.set(1);
        finishSwipe("left");
      } else if (e.translationY < -90 && dy > dx) {
        snapBack();
        runOnJS(onInfo)();
      } else {
        snapBack();
      }
    });

  const tap = Gesture.Tap()
    .enabled(isTop)
    .maxDuration(260)
    .onEnd((_e, success) => {
      if (success) runOnJS(onInfo)();
    });

  const composed = Gesture.Simultaneous(tap, pan);

  const cardStyle = useAnimatedStyle(() => {
    const ratio = clamp(tx.get() / (width || 1), -1, 1);
    const rotate = interpolate(ratio, [-1, 1], [-10, 10]);
    const scale = baseScale.get() * interpolate(ratio, [-1, 1], [1, 1.02]);
    return {
      transform: [
        { translateX: tx.get() },
        { translateY: ty.get() + baseTy.get() },
        { rotate: `${rotate}deg` },
        { scale },
      ],
    };
  });

  const rightStyle = useAnimatedStyle(() => ({
    opacity: like.get(),
    transform: [{ scale: interpolate(like.get(), [0, 1], [0.8, 1]) }, { rotate: "12deg" }],
  }));
  const leftStyle = useAnimatedStyle(() => ({
    opacity: nope.get(),
    transform: [{ scale: interpolate(nope.get(), [0, 1], [0.8, 1]) }, { rotate: "-12deg" }],
  }));

  return (
    <GestureDetector gesture={composed}>
      <Animated.View
        className="absolute inset-0"
        style={[cardStyle, { zIndex: 20 - depth }]}
        accessibilityLabel={isTop ? "Swipe card. Swipe right to apply, left to skip, tap for details" : undefined}
      >
        <View className="flex-1">{children}</View>
        <View className="absolute inset-0" pointerEvents="none">
          {stampRight ? (
            <Animated.View className="absolute left-5 top-12" style={rightStyle}>
              {stampRight}
            </Animated.View>
          ) : null}
          {stampLeft ? (
            <Animated.View className="absolute right-5 top-12" style={leftStyle}>
              {stampLeft}
            </Animated.View>
          ) : null}
        </View>
      </Animated.View>
    </GestureDetector>
  );
}
