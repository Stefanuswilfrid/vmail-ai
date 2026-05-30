import { atom } from "jotai";
import { atomFamily, atomWithStorage } from "jotai/utils";

import { WidgetScreen } from "../types";

export const screenAtom = atom<WidgetScreen>("loading");
export const organizationIdAtom = atom<string | null>(null);
