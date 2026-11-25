import { qrCardData } from "@/constants";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "QR Codes | BIGRIYO",
  description: "Use the important qr codes on BIGRIYO."
};

const Qr = () => {
  return (
    <div>
      {/* Page Header */}
      <Ribbon name="QR Codes" showFontSize={false} />

      {/* Cards */}
      <section className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <div className="mb-4 md:mb-8 font-semibold text-center">
          <p className="text-xl text-muted-foreground">Use QR Codes For Quick Actions</p>
          <p className="hidden md:block text-3xl">BIGRIYO Repairing Services Important QR Codes</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 place-content-center place-items-center gap-8">
          {qrCardData.map((card) => (
            <Link
              key={card.id}
              href={card.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border overflow-hidden w-full max-w-xs shadow-md">
              <div className=" flex flex-col gap-4 p-4">
                {card.image && (
                  <Image
                    width={196}
                    height={196}
                    src={card.image}
                    alt={card.title}
                    className="w-full h-auto object-contain border border-border rounded"
                  />
                )}
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold">{card.title}</h3>
                  <p className=" text-sm">{card.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Qr;
