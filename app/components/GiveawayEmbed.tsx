"use client";

import { useEffect } from "react";

/**
 * Mounts the KingSumo giveaway widget.
 *
 * KingSumo ships a loader script (embed.js) that scans the page for a
 * `div#kingsumo-embed` carrying a `data-url` and renders the giveaway into it.
 * We inject that script once on mount (guarded so client-side navigation or
 * Fast Refresh can't load it twice).
 */
export default function GiveawayEmbed() {
  useEffect(() => {
    if (document.getElementById("kingsumo-embed-script")) return;
    const script = document.createElement("script");
    script.id = "kingsumo-embed-script";
    script.src = "https://kingsumo.com/js/embed.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      id="kingsumo-embed"
      data-url="https://kingsumo.com/g/m2dz2l3/win-500-cash-5-bump-lifetime-deals"
    />
  );
}
