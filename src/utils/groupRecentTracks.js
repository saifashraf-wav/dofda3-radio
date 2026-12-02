export function groupRecentTracks(tracks, currentTime) {
  if (currentTime === null || currentTime === undefined) {
    return [];
  }

  const today = new Date(currentTime);

  const yesterday = new Date(currentTime);
  yesterday.setDate(yesterday.getDate() - 1);

  const groups = new Map();

  const sortedTracks = [...tracks].sort((a, b) => b.playedAt - a.playedAt);

  for (const track of sortedTracks) {
    const date = new Date(track.playedAt);

    let label;

    if (date.toDateString() === today.toDateString()) {
      label = "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      label = "Yesterday";
    } else {
      label = date.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    }

    if (!groups.has(label)) {
      groups.set(label, []);
    }

    groups.get(label).push(track);
  }

  return Array.from(groups, ([label, tracks]) => ({
    label,
    tracks,
  }));
}
