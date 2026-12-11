export const USER_PROFILES_STORAGE_KEY = 'skillswap_user_profiles';

function readProfiles() {
  const storedProfiles = localStorage.getItem(USER_PROFILES_STORAGE_KEY);
  if (!storedProfiles) return [];

  try {
    const profiles = JSON.parse(storedProfiles);
    if (Array.isArray(profiles)) return profiles;
    console.error('The saved SkillSwap profiles are invalid; clearing them.');
  } catch (error) {
    console.error('Could not read SkillSwap profiles from localStorage.', error);
  }

  localStorage.removeItem(USER_PROFILES_STORAGE_KEY);
  return [];
}

export function getUserProfiles() {
  return readProfiles();
}

export function getUserProfile(userId) {
  return readProfiles().find((profile) => profile.userId === userId);
}

export function saveUserProfile(profile) {
  const profiles = readProfiles();
  const updatedProfiles = profiles.some((savedProfile) => savedProfile.userId === profile.userId)
    ? profiles.map((savedProfile) => (
      savedProfile.userId === profile.userId ? profile : savedProfile
    ))
    : [...profiles, profile];

  localStorage.setItem(USER_PROFILES_STORAGE_KEY, JSON.stringify(updatedProfiles));
  return profile;
}

export function saveUserProfiles(profiles) {
  localStorage.setItem(USER_PROFILES_STORAGE_KEY, JSON.stringify(profiles));
}
