"use client";

import type { DownloadItem } from "@/types";
import useStatus from "@/context/Status";

interface DownloadBtnProps {
  item: DownloadItem;
}

const DownloadBtn: React.FC<DownloadBtnProps> = ({ item }) => {
  const { showStatus } = useStatus();

  const handleDownload = () => {
    if (item.downloadUrl) window.open(item.downloadUrl);
    else showStatus("info", "Coming Soon!");
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="w-full px-3 py-2 text-sm transition-colors duration-200 cursor-pointer rounded-full border hover:bg-primary hover:border-primary hover:text-primary-foreground">
      Download
    </button>
  );
};

export default DownloadBtn;
