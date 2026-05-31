"use client";

import { useSetAtom } from "jotai";
import { Button } from "@workspace/ui/components/button";
import { screenAtom } from "../../atoms/widget-atoms";
import { WidgetHeader } from "../components/widget-header";

export const WidgetVoiceScreen = () => {
  const setScreen = useSetAtom(screenAtom);

  return (
    <>
      <WidgetHeader>
        <p className="px-2 py-4 font-semibold">Voice assistant</p>
      </WidgetHeader>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 p-4 text-center text-muted-foreground">
        <p className="text-sm">Voice assistant coming soon.</p>
        <Button onClick={() => setScreen("selection")} variant="outline">
          Back
        </Button>
      </div>
    </>
  );
};
