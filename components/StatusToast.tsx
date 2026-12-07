"use client";

import type { StatusType } from "@/types";
import useStatus from "@/context/Status";

const StatusToast = () => {
  const { status, clearStatus } = useStatus();

  if (!status) return null;

  const styles: Record<StatusType, string> = {
    info: "bg-primary/80 border-primary/30 text-primary-foreground shadow-primary/10",
    error: "bg-failure/80 border-failure/30 text-failure-foreground shadow-failure/10",
    success: "bg-success/80 border-success/30 text-success-foreground shadow-success/10",
    warning: "bg-secondary/80 border-secondary/30 text-secondary-foreground shadow-secondary/10"
  };

  return (
    <div className="fixed bottom-4 right-0 left-0 z-50 pointer-events-none flex items-center justify-center px-4">
      <span
        onClick={clearStatus}
        className={`${styles[status.type]} pointer-events-auto cursor-pointer text-center px-4 py-3 rounded-lg shadow-md backdrop-blur-md border text-xs font-medium tracking-wide`}>
        {status.message}
      </span>
    </div>
  );
};

export default StatusToast;
