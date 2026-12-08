"use client";

import { useEffect } from "react";
import Image from "next/image";
import useStatus from "@/context/Status";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const Error = ({ error, reset }: ErrorPageProps) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const { showStatus } = useStatus();

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12 min-h-[80vh] flex flex-col items-center justify-center">
      <div className="relative w-24 h-24">
        <Image fill src="/icons/error.svg" alt="error" sizes="96px" />
      </div>
      <div className="space-y-1 mb-8 text-center">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Something went wrong!</h1>
        <p className="text-sm text-muted-foreground">We encountered an error loading this section.</p>
        <p className="text-sm text-muted-foreground">Please try reloading.</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={reset}
          className="w-full px-6 py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
          Reload
        </button>
        <button
          onClick={() => showStatus("info", "Coming Soon!")}
          className="w-full px-6 py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
          Report
        </button>
      </div>
    </div>
  );
};

export default Error;
