"use client";

import { useState } from "react";
import useStatus from "@/context/Status";
import Image from "next/image";

const PromoBar = () => {
  const [visible, setVisible] = useState(true);
  const { showStatus } = useStatus();

  if (!visible) return null;

  return (
    <div className="w-full bg-secondary text-secondary-foreground font-semibold">
      <div className="flex items-center justify-between gap-2 max-w-7xl mx-auto py-2 px-4 lg:px-0 text-sm">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <div className="md:hidden flex gap-1 items-center">
            <span>Dashain & Dipawali Offer!</span>
            <span className="inline-block rounded bg-primary px-1 py-0.25 text-[10px] text-primary-foreground">
              -10%
            </span>
          </div>
          <span className="hidden md:block">BIGRIYO is currently offering 10% discounts for Dashain & Dipawali.</span>
        </div>
        <div className="flex items-center gap-2 shrink-0 text-xs md:italic font-semibold text-secondary-foreground">
          <button
            onClick={() => showStatus("info", "Coming Soon!")}
            className="rounded border border-white/30 px-1.5 py-0.5 md:px-3 md:py-1 transition-colors hover:border-white hover:bg-white/20 cursor-pointer">
            Check it out
          </button>
          <button
            onClick={() => setVisible(false)}
            aria-label="Dismiss banner"
            className="rounded border border-white/30 p-0.75 md:p-1.5 transition-colors hover:border-white hover:bg-white/20 cursor-pointer">
            <Image width={12} height={12} src="/icons/cross.svg" alt="cross" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromoBar;
