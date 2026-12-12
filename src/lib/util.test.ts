import { describe, expect, it } from "vitest";
import {
  dateRangeLabel,
  normalizeName,
  parsePrice,
  parseQty,
  priceText,
  sanitizePrice,
  weekLabel,
} from "./util";

describe("dateRangeLabel", () => {
  it("formats a same-month range", () => {
    expect(dateRangeLabel(new Date(2026, 6, 13), new Date(2026, 6, 19))).toBe("Jul 13 – 19");
  });

  it("formats a cross-month range", () => {
    expect(dateRangeLabel(new Date(2026, 5, 30), new Date(2026, 6, 6))).toBe("Jun 30 – Jul 6");
  });

  it("appends the year only when asked", () => {
    expect(dateRangeLabel(new Date(2026, 6, 13), new Date(2026, 6, 19), true)).toBe(
      "Jul 13 – 19, 2026",
    );
  });
});

describe("weekLabel", () => {
  it("still formats a week's own Monday-to-Sunday span", () => {
    expect(weekLabel("2026-07-13")).toBe("Jul 13 – 19");
  });
});

describe("normalizeName", () => {
  it("lowercases plain input", () => {
    expect(normalizeName("Bhavin")).toBe("bhavin");
  });

  it("trims surrounding whitespace", () => {
    expect(normalizeName("  bhavin  ")).toBe("bhavin");
  });

  it("strips a zero-width space, which trim() alone would leave behind", () => {
    expect(normalizeName("bhavin​")).toBe("bhavin");
  });

  it("strips a soft hyphen", () => {
    expect(normalizeName("bha­vin")).toBe("bhavin");
  });

  it("collapses whitespace-only input to an empty string", () => {
    expect(normalizeName("   ")).toBe("");
  });
});

describe("parseQty", () => {
  it("prices a bare count at whatever price it is given", () => {
    expect(parseQty("5", 0.6)).toEqual({ qty: 5, price: 0.6 });
    expect(parseQty("5", 0.5)).toEqual({ qty: 5, price: 0.5 });
  });

  it("lets count x price override the given price", () => {
    expect(parseQty("50x0.75", 0.6)).toEqual({ qty: 50, price: 0.75 });
  });

  it("rejects zero and junk", () => {
    expect(parseQty("0", 0.6)).toBeNull();
    expect(parseQty("5x0", 0.6)).toBeNull();
    expect(parseQty("", 0.6)).toBeNull();
  });
});

describe("parsePrice", () => {
  it("reads whole and decimal prices", () => {
    expect(parsePrice("1")).toBe(1);
    expect(parsePrice("0.6")).toBe(0.6);
    expect(parsePrice(" 0.75 ")).toBe(0.75);
    expect(parsePrice(".5")).toBe(0.5);
    expect(parsePrice("2.")).toBe(2);
  });

  it("keeps up to four decimals, the column's precision", () => {
    expect(parsePrice("0.1234")).toBe(0.1234);
    expect(parsePrice("0.12345")).toBeNull();
  });

  it("rejects zero, blanks, and anything that is not a plain number", () => {
    expect(parsePrice("0")).toBeNull();
    expect(parsePrice("0.0")).toBeNull();
    expect(parsePrice("")).toBeNull();
    expect(parsePrice(".")).toBeNull();
    expect(parsePrice("-1")).toBeNull();
    expect(parsePrice("1e3")).toBeNull();
    expect(parsePrice("abc")).toBeNull();
  });

  it("rejects a price too big for the column", () => {
    expect(parsePrice("999999.9999")).toBe(999999.9999);
    expect(parsePrice("1000000")).toBeNull();
  });
});

describe("sanitizePrice", () => {
  it("keeps digits and the first dot only", () => {
    expect(sanitizePrice("0.6")).toBe("0.6");
    expect(sanitizePrice("$0.6")).toBe("0.6");
    expect(sanitizePrice("1.2.3")).toBe("1.23");
    expect(sanitizePrice("a1b")).toBe("1");
  });

  it("stops at four decimals", () => {
    expect(sanitizePrice("0.123456")).toBe("0.1234");
  });
});

describe("priceText", () => {
  it("shows cents the way a price is written", () => {
    expect(priceText(0.5)).toBe("0.50");
    expect(priceText(1)).toBe("1.00");
    expect(priceText(0.07)).toBe("0.07");
  });

  it("keeps extra decimals rather than hiding them", () => {
    expect(priceText(0.125)).toBe("0.125");
  });
});
