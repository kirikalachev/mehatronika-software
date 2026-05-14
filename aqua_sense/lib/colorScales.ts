export function getZoneColor(
  indicator: string | null,
  value: number
): string {
  if (!indicator) return "#0ea5e9";

  switch (indicator) {
    case "oxygen":
      if (value < 4) return "#ef4444";
      if (value < 6) return "#f59e0b";
      return "#10b981";
    case "chlorophyll":
      if (value > 20) return "#ef4444";
      if (value > 10) return "#f59e0b";
      return "#10b981";
    case "turbidity":
      if (value > 50) return "#ef4444";
      if (value > 20) return "#f59e0b";
      return "#10b981";
    case "pollution":
      if (value > 7) return "#ef4444";
      if (value > 4) return "#f59e0b";
      return "#10b981";
    default:
      return "#0ea5e9";
  }
}

export function getStatusColor(
  value: number,
  type: "oxygen" | "chlorophyll" | "turbidity" | "pollution"
): string {
  return getZoneColor(type, value);
}

export function getIndicatorValue(
  zone: { data: Record<string, number> },
  indicator: string | null
): number {
  if (!indicator) return 0;
  return (zone.data as Record<string, number>)[indicator] ?? 0;
}
