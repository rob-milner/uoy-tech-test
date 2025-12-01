/**
 * Parse and evaluate date expressions like:
 *   now()+10d+12h
 *   now()-30m
 *   now()+1y-2mon+3d
 */

type TimeUnit = "s" | "m" | "h" | "d" | "mon" | "y";

// --- Core parser ------------------------------------------------------------

export function parseDateExpression(expr: string): Date {
  expr = expr.replace(/\s+/g, "").toLowerCase();

  if (!expr.startsWith("now()")) {
    throw new Error("Only 'now()' is supported as the base date");
  }

  let date = new Date();
  const rest = expr.slice(5); // remove "now()"

  // Pattern: +10d, -3h, +2mon, etc.
  const regex = /([+-])(\d+)(mon|y|d|h|m|s)/g;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(rest)) !== null) {
    const operator = match[1] as "+" | "-";
    const amount = parseInt(match[2], 10);
    const unit = match[3] as TimeUnit;

    date = applyDateOperation(date, operator, amount, unit);
  }

  return date;
}

// --- Apply operations -------------------------------------------------------

function applyDateOperation(
  base: Date,
  operator: "+" | "-",
  amount: number,
  unit: TimeUnit
): Date {
  const delta = operator === "+" ? amount : -amount;
  const d = new Date(base);

  switch (unit) {
    case "s":
      d.setSeconds(d.getSeconds() + delta);
      break;
    case "m":
      d.setMinutes(d.getMinutes() + delta);
      break;
    case "h":
      d.setHours(d.getHours() + delta);
      break;
    case "d":
      d.setDate(d.getDate() + delta);
      break;
    case "mon":
      d.setMonth(d.getMonth() + delta);
      break;
    case "y":
      d.setFullYear(d.getFullYear() + delta);
      break;
  }
  return d;
}
