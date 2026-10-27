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
      <div className="overflow-x-auto max-w-7xl mx-auto px-4 lg:px-0 my-8 rounded-xl">
        <div className="mb-4 md:mb-8 font-semibold text-center">
          <p className="text-xl text-muted-foreground">Discover & Download Our Products</p>
          <p className="hidden md:block text-3xl">Specialized Templates & Products By SRIYOG</p>
        </div>
        <table className="border-collapse text-sm md:text-base md:border-2 border-secondary rounded-xl w-full">
          <thead className="hidden bg-secondary text-primary-foreground md:table-header-group">
            <tr className="font-bold text-xl">
              <th className="whitespace-nowrap px-4 py-3 text-left">Title</th>
              <th className="whitespace-nowrap px-4 py-3 text-left">Size</th>
              <th className="whitespace-nowrap px-4 py-3 text-left">Type</th>
              <th className="whitespace-nowrap px-4 py-3 text-left">Last Updated</th>
              <th className="whitespace-nowrap px-4 py-3 text-left">Download</th>
            </tr>
          </thead>
          <tbody>
            {downloadsData.map((item, index) => (
              <tr
                key={item.id}
                className={`mb-4 block p-4 shadow-sm md:table-row md:p-0 ${
                  index % 2 === 0 ? "bg-muted rounded-xl" : "bg-secondary/80 rounded-md text-secondary-foreground"
                }`}>
                <td className="block text-xl md:text-base font-bold px-4 py-3 md:table-cell">{item.title}</td>
                <td className="block px-4 py-2 md:table-cell">
                  <span className="font-semibold md:hidden">File Size: </span>
                  {item.size}
                </td>
                <td className="block px-4 py-2 md:table-cell">
                  <span className="font-semibold md:hidden">File Type: </span>
                  {item.type}
                </td>
                <td className="block px-4 py-2 md:table-cell md:align-middle">
                  <span className="font-semibold md:hidden">Published Date: </span>
                  {item.publishedDate}
                </td>
                <td className="block px-4 py-2 md:table-cell md:align-middle">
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
