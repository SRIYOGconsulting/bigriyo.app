"use client";

import { useState } from "react";
import Image from "next/image";
import useStatus from "@/context/Status";

const MAX_CLAPS = 10;

const ClapButton = () => {
  const [clicked, setClicked] = useState(false);
  const [clapCount, setClapCount] = useState(0);
  const [totalClaps, setTotalClaps] = useState(93);

  const { showStatus } = useStatus();
  const limitExceeded = clapCount >= MAX_CLAPS;

  const handleClap = () => {
    if (limitExceeded) {
      showStatus("info", "Clap Limit Exceeded! Try Again Later!");
      return;
    }

    setClapCount(clapCount + 1);
    setTotalClaps(totalClaps + 1);
    setClicked(true);
    setTimeout(() => setClicked(false), 150);
  };

  return (
    <div className="relative">
      <button
        onClick={handleClap}
        className={`relative w-10 h-10 md:w-12 md:h-12 border-2 ${limitExceeded ? "border-border bg-muted/80" : clicked ? "border-primary bg-primary/80" : "border-secondary bg-secondary-foreground"} rounded-full cursor-pointer p-2 shrink-0 shadow-md`}>
        <Image fill src="/icons/clap.svg" alt="clap button" className="p-1 md:p-2" />
      </button>
      <p className="absolute -top-1 -right-2 px-1 text-xs font-medium bg-failure text-failure-foreground rounded-full">
        {totalClaps > 99 ? "99+" : totalClaps}
      </p>
    </div>
  );
};

export default ClapButton;
