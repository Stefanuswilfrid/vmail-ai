"use client"

import { useAtomValue } from "jotai"
import { screenAtom } from "../../atoms/widget-atoms"
import { WidgetChatScreen } from "../screens/widget-chat-screen"
import { WidgetErrorScreen } from "../screens/widget-error-screen"
import { WidgetContactScreen } from "../screens/widget-contact-screen"
import { WidgetSelectionScreen } from "../screens/widget-selection-screen"

export const WidgetView = () => {
  const screen = useAtomValue(screenAtom)
  console.log("screen", screen)

  const screenComponents = {
    loading: <WidgetLoadingScreen organizationId={organizationId} />,
    error: <WidgetErrorScreen />,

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