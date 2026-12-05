"use client";

import { useState } from "react";

const inputClass =
  "block w-full max-w-[580px] rounded-[10px] border-[1.5px] border-line bg-white px-3.5 py-3 font-sans text-base focus:border-accent focus:outline-none";
const labelClass = "mt-4 block text-[0.95rem] font-bold text-navy";

// Kalkulator namerno nema unapred upisanu stopu: iznos akcize se može promeniti usred kvartala.
export function Calculator() {
  const [liters, setLiters] = useState("");
  const [rate, setRate] = useState("");

  const a = Number(liters);
  const b = Number(rate);
  const valid =
    liters !== "" && rate !== "" && Number.isFinite(a) && Number.isFinite(b) && a >= 0 && b >= 0;
  const result = valid
    ? `${new Intl.NumberFormat("sr-RS", { maximumFractionDigits: 2 }).format(a * b)} RSD`
    : "—";

  return (
    <section className="c-section">
      <h2>Radni obračun za jedan period</h2>
      <label htmlFor="litri" className={labelClass}>
        Kvalifikovani litri goriva
      </label>
      <input
        id="litri"
        type="number"
        min="0"
        step="0.01"
        inputMode="decimal"
        placeholder="Na primer 3000"
        value={liters}
        onChange={(e) => setLiters(e.target.value)}
        className={inputClass}
      />
      <label htmlFor="stopa" className={labelClass}>
        Proverena refakcija po litru (RSD)
      </label>
      <input
        id="stopa"
        type="number"
        min="0"
        step="0.01"
        inputMode="decimal"
        placeholder="Unesite iznos za datum kupovine"
        value={rate}
        onChange={(e) => setRate(e.target.value)}
        className={inputClass}
      />
      <p className="c-result" aria-live="polite">
        Radna procena: <strong>{result}</strong>
      </p>
      <p>
        Za drugi period sa drugačijom stopom uradite novi obračun i saberite rezultate. Broj litara i
        stopu proverite u dokumentaciji i važećim propisima.
      </p>
    </section>
  );
}
