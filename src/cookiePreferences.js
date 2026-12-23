// Increment when the wording or scope of consent changes.
const version = 2;
export const preferenceKey = "strikeball-club-cookie-preference";

export function readPreference(counter) {
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (
      saved?.version === version &&
      typeof saved.accepted === "boolean" &&
      typeof saved.showMap === "boolean" &&
      Number.isFinite(Date.parse(saved.date))
    ) {
      return {
        accepted: saved.counter === counter ? saved.accepted : null,
        showMap: saved.showMap,
      };
    }
  } catch {
    // The site also works with storage blocked or cleared.
  }
  return { accepted: null, showMap: false };
}

export function savePreference(counter, accepted, showMap) {
  try {
    localStorage.setItem(
      preferenceKey,
      JSON.stringify({ version, counter, accepted, showMap, date: new Date().toISOString() }),
    );
    return true;
  } catch {
    return false;
  }
}
