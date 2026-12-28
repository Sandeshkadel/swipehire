import React, { useCallback, useState } from "react";
import { LayoutChangeEvent } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { clamp, useAnimatedStyle, useSharedValue, withSpring } from "react-native-reanimated";
import { runOnJS } from "react-native-reanimated";
import { Text, View } from "@/tw";
import { Animated } from "@/tw/animated";
import { SPRING } from "@/theme/tokens";

interface RadiusSliderProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

export function RadiusSlider({ value, onChange, min = 1, max = 50 }: RadiusSliderProps) {
  const [width, setWidth] = useState(0);
  const pos = useSharedValue(min === max ? 0 : (value - min) / (max - min));
  const widthRef = React.useRef(0);

  React.useEffect(() => {
    widthRef.current = width;
  }, [width]);

  React.useEffect(() => {
    if (width > 0) pos.set((value - min) / (max - min));
  }, [value, min, max, width]);

  const commit = useCallback(
    (ratio: number) => {
      const next = Math.round(min + ratio * (max - min));
      onChange(Math.max(min, Math.min(max, next)));
    },
    [min, max, onChange],
  );

  const updateFromX = (x: number) => {
    const ratio = clamp(x / widthRef.current, 0, 1);
    pos.set(withSpring(ratio, SPRING.snap));
    runOnJS(commit)(ratio);
  };

  const pan = Gesture.Pan()
    .minDistance(0)
    .onBegin((e) => {
      if (widthRef.current > 0) updateFromX(e.x);
    })
    .onUpdate((e) => {
      if (widthRef.current > 0) updateFromX(e.x);
    });

  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const trackStyle = useAnimatedStyle(() => ({
    width: pos.get() * (width || 1),
  }));
  const knobStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: pos.get() * (width || 1) }],
  }));

  return (
    <View className="w-full">
      <View className="mb-2 flex-row items-center justify-between">
        <Text className="text-[15px] font-semibold text-ink">Distance radius</Text>
        <Text className="rounded-full bg-indigo-soft px-3 py-1 text-[13px] font-bold text-indigo-deep">{value} km</Text>
      </View>
      <GestureDetector gesture={pan}>
        <View className="justify-center py-3" onLayout={onLayout}>
          <View className="h-1.5 w-full rounded-full bg-hair-strong">
            <Animated.View className="h-1.5 rounded-full bg-coral" style={trackStyle} />
            <Animated.View
              className="absolute left-0 top-1/2 h-7 w-7 -ml-3.5 rounded-full border-[3px] border-coral bg-white shadow-card"
              style={[knobStyle, { marginTop: -14 }]}
            />
          </View>
        </View>
      </GestureDetector>
    </View>
  );
}
