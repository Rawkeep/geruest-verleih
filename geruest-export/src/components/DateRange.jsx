import Icon from "./Icon.jsx";
import { todayISO } from "../lib/format.js";
import { useRental } from "../context/RentalContext.jsx";

// Auswahl des Mietzeitraums (Start/Ende). Zeigt die berechnete Mietdauer.
export default function DateRange({ compact }) {
  const { start, end, days, setRange } = useRental();
  const min = todayISO();

  return (
    <div>
      <div className="field-row" style={{ marginBottom: compact ? 0 : "0.4rem" }}>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="dr-start">Mietbeginn</label>
          <input
            id="dr-start"
            className="input"
            type="date"
            min={min}
            value={start}
            onChange={(e) => setRange(e.target.value, end < e.target.value ? e.target.value : end)}
          />
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="dr-end">Mietende</label>
          <input
            id="dr-end"
            className="input"
            type="date"
            min={start || min}
            value={end}
            onChange={(e) => setRange(start, e.target.value)}
          />
        </div>
      </div>
      <p className="field-hint" style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginTop: "0.5rem" }}>
        <Icon name="calendar" size={15} />
        {days > 0 ? (
          <>
            Mietdauer: <strong style={{ color: "var(--ink)" }}>{days} {days === 1 ? "Tag" : "Tage"}</strong>
            {days >= 7 && " — Wochenpreis greift automatisch"}
          </>
        ) : (
          "Bitte gültigen Zeitraum wählen (Ende ≥ Beginn)."
        )}
      </p>
    </div>
  );
}
