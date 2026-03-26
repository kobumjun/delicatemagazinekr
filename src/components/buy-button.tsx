"use client";

import { useState } from "react";

type Props = {
  productSlug: string;
};

export function BuyButton({ productSlug }: Props) {
  const [label, setLabel] = useState("Shop now");

  const onClick = async () => {
    setLabel("Connecting...");
    const response = await fetch("/api/checkout/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: productSlug }),
    });
    const data = (await response.json()) as { checkoutUrl?: string };
    setLabel("Shop now");
    if (data.checkoutUrl) {
      window.location.href = data.checkoutUrl;
    }
  };

  return (
    <button
      onClick={onClick}
      className="h-11 border border-white/45 px-7 text-[11px] uppercase tracking-[0.2em] transition hover:bg-white hover:text-black"
    >
      {label}
    </button>
  );
}
