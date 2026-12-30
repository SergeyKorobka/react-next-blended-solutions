// "2027-03-04" → "4 березня"
export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
