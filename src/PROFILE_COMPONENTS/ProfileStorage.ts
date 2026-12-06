import type { ProfileSocialLink } from "@/DASHBOARDCOMPONENTS/Dashboard_Types.ts/Profile_Types/ProfilePage";

export const PROFILE_STORAGE_KEY = "global-students:profile:v1";
export const PROFILE_UPDATED_EVENT = "global-students:profile-change";

export const getProfileSnapshot = () => {
  return localStorage.getItem(PROFILE_STORAGE_KEY) ?? "";
};

export const subscribeToProfile = (onStoreChange: () => void) => {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(PROFILE_UPDATED_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(PROFILE_UPDATED_EVENT, onStoreChange);
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

export const parseProfileSocialLinks = (
  profile: Record<string, unknown>,
): ProfileSocialLink[] => {
  if (!Array.isArray(profile.socialLinks)) {
    const legacyLinks = [
      ["website", "Website"],
      ["linkedin", "LinkedIn"],
      ["github", "GitHub"],
      ["instagram", "Instagram"],
    ] as const;

    return legacyLinks.flatMap(([key, platform]) => {
      const url = profile[key];
      return typeof url === "string" && url.trim()
        ? [{ id: `legacy-${key}`, platform, url }]
        : [];
    });
  }

  return profile.socialLinks.flatMap((item: unknown, index: number) => {
    if (
      !isRecord(item) ||
      typeof item.platform !== "string" ||
      typeof item.url !== "string"
    ) {
      console.error(`Ignoring invalid saved social link at index ${index}.`);
      return [];
    }

    return [
      {
        id:
          typeof item.id === "string" && item.id
            ? item.id
            : `saved-social-link-${index}`,
        platform: item.platform,
        url: item.url,
      },
    ];
  });
};

export const parseStoredProfileSocialLinks = (
  snapshot: string,
): ProfileSocialLink[] => {
  if (!snapshot) return [];

  try {
    const parsed: unknown = JSON.parse(snapshot);
    if (!isRecord(parsed)) {
      console.error("Saved profile data is not an object.");
      return [];
    }
    return parseProfileSocialLinks(parsed);
  } catch (error) {
    console.error("Failed to load profile social links:", error);
    return [];
  }
};
