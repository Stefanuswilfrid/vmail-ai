"use client";

import { Suspense } from "react";
import { useAtomValue } from "jotai";
import { screenAtom } from "../../atoms/widget-atoms";
import type { WidgetScreen } from "../../types";
import { WidgetAuthScreen } from "../screens/widget-auth-screen";
import { WidgetChatScreen } from "../screens/widget-chat-screen";
import { WidgetContactScreen } from "../screens/widget-contact-screen";
import { WidgetErrorScreen } from "../screens/widget-error-screen";
import { WidgetInboxScreen } from "../screens/widget-inbox-screen";
import { WidgetLoadingScreen } from "../screens/widget-loading-screen";
import { WidgetSelectionScreen } from "../screens/widget-selection-screen";
import { WidgetVoiceScreen } from "../screens/widget-voice-screen";

const screenComponents: Record<WidgetScreen, React.ReactNode> = {
  loading: <WidgetLoadingScreen />,
  error: <WidgetErrorScreen />,
  selection: <WidgetSelectionScreen />,
  voice: <WidgetVoiceScreen />,
  auth: <WidgetAuthScreen />,
  inbox: <WidgetInboxScreen />,
  chat: <WidgetChatScreen />,
  contact: <WidgetContactScreen />,
};

export const WidgetView = () => {
  const screen = useAtomValue(screenAtom);

  return (
    <main className="flex h-full w-full flex-col overflow-hidden rounded-xl border bg-muted">
      
        {screenComponents[screen]}
    </main>
  );
};
