export type Rates = Record<string, number>;

export const FALLBACK_DATE = "2026-12-23";

const FALLBACK_RATES: Rates = {
  JPY: 1,
  EUR: 0.00578,
  USD: 0.00619,
  GBP: 0.00484,
  MXN: 0.124,
  COP: 21.32,
  ARS: 10.07,
  CLP: 6.22,
  BRL: 0.035,
  PEN: 0.0216,
};

export async function getYenRates(): Promise<{ rates: Rates; date: string }> {
  try {
    const res = await fetch("https://api.exchangerate-api.com/v4/latest/JPY", {
      next: { revalidate: 43200 },
      signal: AbortSignal.timeout(10000),
    });
    if (res.ok) {
      const data = await res.json();
      const rates: Rates = { JPY: 1 };
      for (const code of Object.keys(FALLBACK_RATES)) {
        const rate = data.rates?.[code];
        rates[code] = typeof rate === "number" && rate > 0 ? rate : FALLBACK_RATES[code];
      }
      if (typeof data.date === "string") return { rates, date: data.date };
    }
  } catch (error) {
    console.error("Error fetching exchange rates:", error);
  }
  return { rates: FALLBACK_RATES, date: FALLBACK_DATE };
}
