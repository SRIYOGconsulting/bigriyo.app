"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PromoBar = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="w-full bg-secondary text-secondary-foreground">
      <div className="max-w-7xl mx-auto py-2 px-4 lg:px-0 flex items-center justify-between md:justify-center gap-2 md:gap-8 text-sm font-semibold">
        <div className="md:hidden flex items-center gap-2">
          <p>Festive Season Offer!</p>
          <span className="inline-block rounded bg-primary px-1 py-0.25 text-[10px] text-primary-foreground">-10%</span>
        </div>
        <p className="hidden md:block">BIGRIYO is currently offering 10% discounts for Christmas & New Year.</p>
        <div className="flex items-center gap-2 shrink-0 text-xs text-secondary-foreground">
          <Link
            href="/bigriyo"
            className="rounded-full border border-secondary-foreground cursor-pointer transition-colors px-2 py-0.5 md:px-3 md:py-1 hover:bg-primary hover:border-primary">
            Check it out
          </Link>
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss banner"
            className="rounded-full border border-secondary-foreground cursor-pointer transition-colors p-1 md:p-1.5 hover:bg-failure hover:border-failure">
            <Image width={12} height={12} src="/icons/cross.svg" alt="cross" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromoBar;
