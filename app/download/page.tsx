import { downloadsData } from "@/data";
import DownloadBtn from "@/components/download/DownloadBtn";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Downloads | BIGRIYO",
  description: "Download digital products from BIGRIYO."
};

const Download = () => {
  return (
    <>
      <Ribbon name="Downloads" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 md:my-12">
        <div className="space-y-2 text-center mb-4 md:mb-8">
          <h3 className="text-xl md:text-3xl font-bold">Discover Our Products</h3>
          <p className="hidden md:block text-muted-foreground">
            Download specialized templates & products offered by SRIYOG
          </p>
        </div>
        <table className="border-collapse w-full">
          <thead className="bg-secondary text-primary-foreground">
            <tr className="font-bold text-xl">
              <th className="px-4 py-3 text-left">Title</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Size</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Type</th>
              <th className="px-4 py-3 text-left hidden md:table-cell">Last Updated</th>
              <th className="px-4 py-3 text-left">Download</th>
            </tr>
          </thead>
          <tbody>
            {downloadsData.map((item, index) => (
              <tr key={item.id} className={`transition-colors ${index % 2 === 0 ? "bg-muted" : "bg-card"}`}>
                <td className="font-bold px-4 py-3">{item.title}</td>
                <td className="px-4 py-2 hidden md:table-cell">{item.size}</td>
                <td className="px-4 py-2 hidden md:table-cell">{item.type}</td>
                <td className="px-4 py-2 hidden md:table-cell align-middle">{item.publishedDate}</td>
                <td className="px-4 py-2 align-middle">
                  <DownloadBtn item={item} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Download;
