export function toTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function sanitizeFilenamePart(input: string): string {
  return input
    .trim()
    .replace(/[\\/:*?"<>|]+/g, "")
    .replace(/\s+/g, " ");
}

export function formatTodayId(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function buildPdfFilenameBase(name: string, date: Date = new Date()): string {
  const cleanName = toTitleCase(sanitizeFilenamePart(name || "Nama Lengkap"));
  const cleanDate = sanitizeFilenamePart(formatTodayId(date));
  return `CV_ATS_${cleanName}_${cleanDate}`;
}