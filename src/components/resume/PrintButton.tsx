"use client";

import { chipClass } from "@/components/Chip";

export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`${chipClass} bg-invert-bg text-invert-fg transition-colors duration-150 hover:bg-invert-hover`}
    >
      {label}
    </button>
  );
}
