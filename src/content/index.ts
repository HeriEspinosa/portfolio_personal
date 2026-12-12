import type { Locale } from "@/i18n/config";
import { profileEn } from "./profile.en";
import { profileEs } from "./profile.es";
import type { Profile } from "./schema";

const profiles: Record<Locale, Profile> = { es: profileEs, en: profileEn };

export const getProfile = (locale: Locale): Profile => profiles[locale];
