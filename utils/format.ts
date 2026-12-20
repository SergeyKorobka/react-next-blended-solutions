export function formatDate(date: string, time: string): string {
  const formatted = new Date(`${date}T${time}`).toLocaleDateString("uk-UA", {
    day: "numeric",
    month: "short",
  });

  return `${formatted} · ${time}`;
}

export function formatPrice(price: number): string {
  return price === 0 ? "Безкоштовно" : `${price} ₴`;
}
