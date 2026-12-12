type ClassInput =
  | string
  | number
  | boolean
  | null
  | undefined
  | Record<string, boolean | null | undefined>
  | ClassInput[];

export function cn(...inputs: ClassInput[]): string {
  const classes: string[] = [];

  for (const item of inputs) {
    if (!item || typeof item === "boolean") continue;
    if (typeof item === "string" || typeof item === "number") {
      classes.push(String(item));
    } else if (Array.isArray(item)) {
      const nested = cn(...item);
      if (nested) classes.push(nested);
    } else if (typeof item === "object") {
      for (const [key, value] of Object.entries(item)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(" ");
}

export function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${day} ${months[month - 1] ?? ""} ${year}`;
}
