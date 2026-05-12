export type Communion = {
  slug: string;
  date: string;
  hour: string;
};

export const communions: Communion[] = [];

export function getCommunionBySlug(slug: string) {
  return communions.find((communion) => communion.slug === slug);
}

export function formatCommunionDate(date: string) {
  const normalizedDate = date.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(normalizedDate)) {
    return normalizedDate;
  }

  const parsedDate = new Date(`${normalizedDate}T12:00:00`);

  return parsedDate.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "long",
  });
}

export function formatCommunionTime(hour: string) {
  return hour.trim();
}

export function formatCommunionHeaderDate(communion: Communion) {
  const dateLabel = formatCommunionDate(communion.date);
  const timeLabel = formatCommunionTime(communion.hour);

  if (!dateLabel) {
    return timeLabel;
  }

  if (!timeLabel) {
    return dateLabel;
  }

  return `${dateLabel} - ${timeLabel}`;
}

export function groupCommunionsByDate(items: Communion[]) {
  return items.reduce<Record<string, Communion[]>>((groups, communion) => {
    const key = formatCommunionDate(communion.date) || "Sin fecha";
    groups[key] = [...(groups[key] ?? []), communion];
    return groups;
  }, {});
}
