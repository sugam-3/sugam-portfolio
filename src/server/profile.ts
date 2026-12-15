import { aboutSections } from "@/data/about";
import { profile } from "@/data/profile";
import type { ContentSection, ProfileData } from "@/types/content";

export async function getProfile(): Promise<ProfileData> {
  return profile;
}

export async function getAboutSections(): Promise<ContentSection[]> {
  return aboutSections;
}