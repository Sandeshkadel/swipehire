import { useCssElement, useNativeVariable as useFunctionalVariable } from "react-native-css";
import { Link as RouterLink } from "expo-router";
import React from "react";

export { useFunctionalVariable as useNativeVariable };

// CSS-enabled expo-router Link
export const Link = (props: React.ComponentProps<typeof RouterLink> & { className?: string }) => {
  return useCssElement(RouterLink as any, props as any, { className: "style" } as any);
};

Link.Trigger = RouterLink.Trigger;
Link.Menu = RouterLink.Menu;
Link.MenuAction = RouterLink.MenuAction;
Link.Preview = RouterLink.Preview;

// Read a CSS variable from JS (returns var() string on web, live value on native)
export const useCSSVariable =
  process.env.EXPO_OS !== "web"
    ? useFunctionalVariable
    : (variable: string) => `var(${variable})`;

export {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Switch,
  ActivityIndicator,
  TouchableOpacity,
  TouchableHighlight,
  Button,
} from "react-native-css/components";
