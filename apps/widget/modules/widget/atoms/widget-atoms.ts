import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

import { WidgetScreen } from "../types";
import { Doc, Id } from "@workspace/backend/_generated/dataModel";
import { CONTACT_SESSION_KEY } from "../constants";

export const screenAtom = atom<WidgetScreen>("loading");
export const contactSessionIdAtom = atomWithStorage<Id<"contactSessions"> | null>(
  CONTACT_SESSION_KEY,
  null,
);
export const errorMessageAtom = atom<string | null>(null);
export const loadingMessageAtom = atom<string | null>(null);

export const conversationIdAtom = atom<Id<"conversations"> | null>(null);

export const widgetSettingsAtom = atom<Doc<"widgetSettings"> | null>(null);
export const vapiSecretsAtom = atom<{
  publicApiKey: string;
} | null>(null);
export const hasVapiSecretsAtom = atom((get) => {
  const settings = get(widgetSettingsAtom);
  return Boolean(
    settings?.vapiSettings?.assistantId && settings?.vapiSettings?.phoneNumber,
  );
});
