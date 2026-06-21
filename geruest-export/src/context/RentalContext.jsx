// Mietkorb: Auswahl von Produkten (Menge) + Mietzeitraum, in localStorage
// persistiert. Live-Preisschätzung über src/lib/pricing.js.
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { rentalDays, linePrice } from "../lib/pricing.js";
import { todayISO, addDaysISO } from "../lib/format.js";

const RentalCtx = createContext(null);
const KEY = "gw_rental_v1";

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    return {
      items: Array.isArray(raw.items) ? raw.items : [],
      start: raw.start || addDaysISO(todayISO(), 3),
      end: raw.end || addDaysISO(todayISO(), 3 + 13),
    };
  } catch {
    return { items: [], start: addDaysISO(todayISO(), 3), end: addDaysISO(todayISO(), 16) };
  }
}

export function RentalProvider({ children }) {
  const [state, setState] = useState(load);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const addItem = useCallback((product, qty = 1) => {
    setState((s) => {
      const existing = s.items.find((i) => i.slug === product.slug);
      const items = existing
        ? s.items.map((i) => (i.slug === product.slug ? { ...i, qty: i.qty + qty } : i))
        : [
            ...s.items,
            {
              slug: product.slug,
              name: product.name,
              unit: product.unit,
              price_day: product.price_day,
              price_week: product.price_week,
              deposit: product.deposit,
              qty,
            },
          ];
      return { ...s, items };
    });
  }, []);

  const setQty = useCallback((slug, qty) => {
    setState((s) => ({
      ...s,
      items: s.items.map((i) => (i.slug === slug ? { ...i, qty: Math.max(1, Math.floor(qty) || 1) } : i)),
    }));
  }, []);

  const removeItem = useCallback((slug) => {
    setState((s) => ({ ...s, items: s.items.filter((i) => i.slug !== slug) }));
  }, []);

  const clear = useCallback(() => setState((s) => ({ ...s, items: [] })), []);

  const setRange = useCallback((start, end) => setState((s) => ({ ...s, start, end })), []);

  const days = useMemo(() => rentalDays(state.start, state.end), [state.start, state.end]);

  const totals = useMemo(() => {
    let net = 0;
    let deposit = 0;
    for (const i of state.items) {
      net += linePrice({ qty: i.qty, priceDay: i.price_day, priceWeek: i.price_week, days: days || 1 });
      deposit += i.qty * (i.deposit || 0);
    }
    return { net: Math.round(net * 100) / 100, deposit: Math.round(deposit * 100) / 100 };
  }, [state.items, days]);

  const count = useMemo(() => state.items.reduce((n, i) => n + i.qty, 0), [state.items]);

  const value = {
    items: state.items,
    start: state.start,
    end: state.end,
    days,
    totals,
    count,
    addItem,
    setQty,
    removeItem,
    clear,
    setRange,
  };
  return <RentalCtx.Provider value={value}>{children}</RentalCtx.Provider>;
}

export const useRental = () => useContext(RentalCtx);
