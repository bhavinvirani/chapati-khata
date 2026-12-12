import { CURRENCY } from "../config";

// ── money ──
export const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
export const money = (n: number) => CURRENCY + round2(n).toFixed(2);
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Canonical form for a person's name: the key the gate matches on.
 *
 * Format characters are stripped before trimming. U+200B and friends are
 * `Cf`, not whitespace, so `trim()` alone leaves them — and a name carrying an
 * invisible character is unique, non-blank, and permanently unable to log in,
 * with no rename to fix it.
 */
export const normalizeName = (s: string) =>
  s
    .replace(/\p{Cf}/gu, "")
    .trim()
    .toLowerCase();

// ── dates ──
const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DOW = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const pad = (n: number) => String(n).padStart(2, "0");
export const ymd = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseYMD = (s: string) => new Date(`${s}T00:00:00`);
export const todayStr = () => ymd(new Date());

/** The Monday (as YYYY-MM-DD) that owns a given date — used as the week id. */
export function weekIdOf(dateStr: string): string {
  const d = parseYMD(dateStr);
  const dow = (d.getDay() + 6) % 7; // Mon = 0
  d.setDate(d.getDate() - dow);
  return ymd(d);
}
export const isCurrentWeek = (weekId: string) => weekId === weekIdOf(todayStr());

/** "Jul 13 – 19" or "Jun 30 – Jul 6" (year only when asked). Shared by
 * weekLabel (a fixed 7-day span) and the Splitwise settlement label (an
 * arbitrary span across one or more weeks). */
export function dateRangeLabel(start: Date, end: Date, withYear = false): string {
  const startYear = start.getFullYear();
  const endYear = end.getFullYear();
  const yearsDiffer = startYear !== endYear;

  if (yearsDiffer && withYear) {
    // Cross-year case: both dates need their years
    if (start.getMonth() === end.getMonth())
      return `${MON[start.getMonth()]} ${start.getDate()}, ${startYear} – ${end.getDate()}, ${endYear}`;
    return `${MON[start.getMonth()]} ${start.getDate()}, ${startYear} – ${MON[end.getMonth()]} ${end.getDate()}, ${endYear}`;
  }

  const y = withYear ? `, ${startYear}` : "";
  if (start.getMonth() === end.getMonth())
    return `${MON[start.getMonth()]} ${start.getDate()} – ${end.getDate()}${y}`;
  return `${MON[start.getMonth()]} ${start.getDate()} – ${MON[end.getMonth()]} ${end.getDate()}${y}`;
}

/** "Jul 13 – 19" or "Jun 30 – Jul 6" (year only when asked). */
export function weekLabel(weekId: string, withYear = false): string {
  const mon = parseYMD(weekId);
  const sun = new Date(mon);
  sun.setDate(sun.getDate() + 6);
  return dateRangeLabel(mon, sun, withYear);
}

/** "Wed Jul 15" */
export function dayLabel(dateStr: string): string {
  const d = parseYMD(dateStr);
  return `${DOW[d.getDay()]} ${MON[d.getMonth()]} ${d.getDate()}`;
}

/** "Jul 15 · 2:14 PM" from an ISO timestamp. */
export function stamp(iso: string): string {
  const d = new Date(iso);
  let h = d.getHours();
  const m = pad(d.getMinutes());
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${MON[d.getMonth()]} ${d.getDate()} · ${h}:${m} ${ap}`;
}

// ── add-box parsing: "5" -> 5 @ price ; "50x0.75" -> 50 @ 0.75 ──
export interface ParsedQty {
  qty: number;
  price: number;
}
/**
 * `price` is what a bare count costs: the group's current price in the add
 * form, but the entry's own stored rate in the edit sheet, so that editing an
 * old entry never quietly re-prices it.
 */
export function parseQty(raw: string, price: number): ParsedQty | null {
  const s = raw.trim().toLowerCase();
  if (/^\d+$/.test(s)) {
    const q = parseInt(s, 10);
    return q > 0 ? { qty: q, price } : null;
  }
  const m = s.match(/^(\d+)x(\d+(?:\.\d+)?)$/);
  if (m) {
    const q = parseInt(m[1], 10);
    const p = parseFloat(m[2]);
    return q > 0 && p > 0 ? { qty: q, price: p } : null;
  }
  return null;
}

/** Restrict the add input to digits, a single 'x', and a decimal in the price part. */
export function sanitizeQty(v: string): string {
  const s = v.replace(/[^0-9x.]/gi, "").toLowerCase();
  const xi = s.indexOf("x");
  if (xi === -1) {
    // qty-only mode: digits only, no dots
    return s.replace(/\./g, "");
  }
  // before x: digits only; after x: digits + at most one dot
  const before = s.slice(0, xi).replace(/[^0-9]/g, "");
  let after = s.slice(xi + 1).replace(/x/g, "");
  const dot = after.indexOf(".");
  if (dot !== -1) {
    after = after.slice(0, dot + 1) + after.slice(dot + 1).replace(/\./g, "");
  }
  return before + "x" + after;
}

// ── the group's price per chapati, typed in Settings ──

/** Exclusive upper bound: `settings.price` is numeric(10,4). */
const PRICE_MAX = 1_000_000;

/**
 * A price the `settings` table will accept, or null. Up to four decimals,
 * matching the column, and nothing `parseFloat` would half-read ("1e3", "2abc").
 */
export function parsePrice(raw: string): number | null {
  const s = raw.trim();
  if (!/^(\d+\.?\d{0,4}|\.\d{1,4})$/.test(s)) return null;
  const p = parseFloat(s);
  return p > 0 && p < PRICE_MAX ? p : null;
}

/** A saved price as the price box shows it: "0.50", or "0.125" if it has more. */
export function priceText(p: number): string {
  return round2(p) === p ? p.toFixed(2) : String(p);
}

/** Restrict the price box to digits, one dot, and four decimals after it. */
export function sanitizePrice(v: string): string {
  const s = v.replace(/[^0-9.]/g, "");
  const dot = s.indexOf(".");
  if (dot === -1) return s;
  const decimals = s
    .slice(dot + 1)
    .replace(/\./g, "")
    .slice(0, 4);
  return s.slice(0, dot + 1) + decimals;
}
