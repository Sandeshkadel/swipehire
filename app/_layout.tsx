import "@/global.css";
import React from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Stack, useRouter, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "@/tw";
import { AppProvider, useApp } from "@/store/AppStore";
import { ThemeProvider } from "@/theme/useTheme";
import { ToastHost } from "@/components/Toast";
import { ScreenSplash } from "@/components/ScreenSplash";
import { PhoneFrame } from "@/components/PhoneFrame";

const AUTH_PATHS = new Set(["/", "/role"]);
const WIZARD_PATHS = new Set(["/seeker-wizard", "/company-wizard"]);

function SessionGate() {
  const { state, currentUser } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  const { hydrated, session, pendingMatch } = state;

  React.useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      if (!AUTH_PATHS.has(pathname) && !WIZARD_PATHS.has(pathname)) {
        router.replace("/");
      }
      return;
    }
    const me = currentUser;
    if (!me) return;
    if (!me.profileComplete) {
      const wizard = me.role === "seeker" ? "/seeker-wizard" : "/company-wizard";
      if (pathname !== wizard) router.replace(wizard);
      return;
    }
    if (AUTH_PATHS.has(pathname) || WIZARD_PATHS.has(pathname)) {
      router.replace(me.role === "seeker" ? "/discover" : "/vacancies");
    }
  }, [hydrated, session, currentUser?.profileComplete, currentUser?.role, pathname]);

  React.useEffect(() => {
    if (!hydrated) return;
    if (pendingMatch) {
      if (pathname !== `/match/${pendingMatch}` && !pathname.startsWith("/chat/")) {
        router.replace({ pathname: "/match/[id]", params: { id: pendingMatch } });
      }
    } else if (pathname.startsWith("/match/")) {
      router.replace(currentUser?.role === "seeker" ? "/discover" : "/vacancies");
    }
  }, [hydrated, pendingMatch, pathname]);

  return null;
}

function RootNavigator() {
  const { state } = useApp();
  if (!state.hydrated) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <ScreenSplash />
      </View>
    );
  }
  return (
    <PhoneFrame>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "transparent" } }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(seek)" />
        <Stack.Screen name="(company)" />
        <Stack.Screen name="job/[id]" options={{ presentation: "modal" }} />
        <Stack.Screen name="vacancy/[id]" options={{ presentation: "modal" }} />
        <Stack.Screen name="post-job" options={{ presentation: "modal" }} />
        <Stack.Screen name="verification" options={{ presentation: "modal" }} />
        <Stack.Screen name="chat/[id]" options={{ presentation: "modal" }} />
        <Stack.Screen name="match/[id]" options={{ presentation: "fullScreenModal", animation: "fade" }} />
      </Stack>
      <SessionGate />
      <ToastHost toast={state.toast} />
    </PhoneFrame>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider>
        <AppProvider>
          <StatusBar style="auto" />
          <RootNavigator />
        </AppProvider>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
