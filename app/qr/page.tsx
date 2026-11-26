import { qrCards } from "@/constants";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "QR Codes | BIGRIYO",
  description: "Use the important qr codes on BIGRIYO."
};

const Qr = () => {
  return (
    <div>
      <Ribbon name="QR Codes" showFontSize={false} />
      <section className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Important QR Codes"
          subHeading="SRIYOG provides QR codes for you to use for quick actions and save time."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {qrCards.map((card) => (
            <div key={card.id} className="rounded-lg border border-border overflow-hidden w-full max-w-xs shadow-md">
              <div className=" flex flex-col gap-4 p-4">
                <Image
                  width={196}
                  height={196}
                  src={card.image}
                  alt={card.title}
                  className="w-full h-auto object-contain border border-border rounded"
                />
                <div className="space-y-2">
                  <h3 className="text-lg lg:text-2xl font-semibold">{card.title}</h3>
                  <p className="text-sm">{card.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Qr;
