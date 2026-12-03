"use client";

import type { DownloadItem } from "@/types";
import useStatus from "@/context/Status";

interface PreviewBtnProps {
  item: DownloadItem;
}

const PreviewBtn: React.FC<PreviewBtnProps> = ({ item }) => {
  const { showStatus } = useStatus();

  const handlePreview = () => {
    if (item.downloadUrl) window.open(item.downloadUrl, "_blank");
    else showStatus("info", "Coming Soon!");
  };

  return (
    <button
      type="button"
      onClick={handlePreview}
      className="w-full px-3 py-2 text-sm transition-colors duration-200 cursor-pointer rounded-full border hover:bg-primary hover:border-primary hover:text-primary-foreground">
      Preview
    </button>
  );
};

export default PreviewBtn;
