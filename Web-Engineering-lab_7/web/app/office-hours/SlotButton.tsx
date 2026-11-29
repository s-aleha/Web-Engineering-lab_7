"use client";

import { useState } from "react";

export default function SlotButton({ day }: { day: string }) {
  const [chosen, setChosen] = useState(false);
  const label = chosen ? "Cancel" : "Select";

  return (
    <button
      type="button"
      aria-label={`${label} ${day}`}
      onClick={() => setChosen((prev) => !prev)}
    >
      {label}
    </button>
  );
}
