import React, { useCallback, useState } from "react";
import { LayoutChangeEvent } from "react-native";
import { View } from "@/tw";
import { SwipeCard } from "./SwipeCard";

interface SwipeDeckProps<T> {
  items: T[];
  keyExtractor: (item: T) => string;
  renderFront: (item: T) => React.ReactNode;
  stampRight?: React.ReactNode;
  stampLeft?: React.ReactNode;
  onSwipedRight: (item: T) => void;
  onSwipedLeft: (item: T) => void;
  onInfo: (item: T) => void;
  loadingNode?: React.ReactNode;
  emptyNode: React.ReactNode;
}

export function SwipeDeck<T>({
  items,
  keyExtractor,
  renderFront,
  stampRight,
  stampLeft,
  onSwipedRight,
  onSwipedLeft,
  onInfo,
  loadingNode,
  emptyNode,
}: SwipeDeckProps<T>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    setSize((prev) => (prev.width === width && prev.height === height ? prev : { width, height }));
  }, []);

  const visible = items.slice(0, 3);

  return (
    <View className="flex-1" onLayout={onLayout}>
      {loadingNode ? (
        loadingNode
      ) : items.length === 0 ? (
        emptyNode
      ) : (
        visible.map((item, i) => (
          <SwipeCard
            key={keyExtractor(item)}
            depth={i}
            width={size.width || 320}
            isTop={i === 0}
            onSwiped={(dir) => (dir === "right" ? onSwipedRight(item) : onSwipedLeft(item))}
            onInfo={() => onInfo(item)}
            stampRight={stampRight}
            stampLeft={stampLeft}
          >
            {renderFront(item)}
          </SwipeCard>
        ))
      )}
    </View>
  );
}
