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
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {qrCards.map((card) => (
            <div key={card.id} className="space-y-4 md:max-w-xs md:mx-auto rounded-xl border border-border p-6">
              <div className="relative h-56 w-56 mx-auto rounded-lg bg-muted p-4">
                <Image fill src={card.image} alt={card.title} sizes="224px" className="object-contain p-2" />
              </div>
              <div className="space-y-1 text-center">
                <h3 className="text-lg font-semibold tracking-tight text-card-foreground lg:text-xl">{card.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Qr;
