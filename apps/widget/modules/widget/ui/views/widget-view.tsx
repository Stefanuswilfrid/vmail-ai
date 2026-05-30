"use client"

import { useAtomValue } from "jotai"
import { screenAtom } from "../../atoms/widget-atoms"
import { WidgetChatScreen } from "../screens/widget-chat-screen"

export const WidgetView = () => {
  const screen = useAtomValue(screenAtom)
  console.log("screen", screen)

  const screenComponents = {
    loading: <WidgetLoadingScreen organizationId={organizationId} />,
    error: <WidgetErrorScreen />,
    auth: <WidgetAuthScreen />,
    voice: <WidgetVoiceScreen />,
    inbox: <WidgetInboxScreen />,
    selection: <WidgetSelectionScreen />,
    chat: <WidgetChatScreen />,
    contact: <WidgetContactScreen />,
  }

  

  return (
    <main className="flex h-full w-full flex-col overflow-hidden rounded-xl border bg-muted">
      test
    </main>
  );
}