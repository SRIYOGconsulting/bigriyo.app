"use client";

import { useState } from "react";
import Image from "next/image";

const InternshipForm = () => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative w-full">
      {loading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm rounded-xl z-10">
          <Image width={48} height={48} src="/icons/loading.svg" alt="load" className="animate-spin" />
          <p className="mt-4 text-xs font-medium text-muted-foreground tracking-wide uppercase">
            Loading internship form...
          </p>
        </div>
      )}
      <iframe
        onLoad={() => setLoading(false)}
        className="airtable-embed rounded-xl border-2 border-border shadow-lg"
        src="https://airtable.com/embed/appcRLi3R3qIFyPIU/pagBvKYaiRmZLtsSn/form"
        width="100%"
        height={`${loading ? "250" : "1500"}`}
      />
    </div>
  );
};

export default InternshipForm;
