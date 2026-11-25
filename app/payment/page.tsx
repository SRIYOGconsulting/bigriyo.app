import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { otherServices } from "@/constants";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Payment | BIGRIYO",
  description: "Get to know the payment methods for BIGRIYO."
};

const Payment = () => {
  return (
    <div>
      <Ribbon name="Payment" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Payment Gateway"
          subHeading="Transfer the payment to our bank account or use the QR code directly."
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="flex flex-col items-center justify-between gap-4 p-6 border-2 border-border rounded-xl shadow-md lg:order-2">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Scan & Pay</h3>
            <div className="max-w-sm mx-auto p-4 rounded-lg border border-border w-full">
              <Image
                width={800}
                height={800}
                src="/payment/1.webp"
                alt="QR Code"
                className="w-full object-contain rounded-md"
              />
            </div>

            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Bank Account Details
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs lg:text-sm w-full">
              <p className="col-span-2 flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                Account Name
                <span className="font-semibold text-muted-foreground text-sm lg:text-lg">
                  Sriyog Consulting Pvt. Ltd.
                </span>
              </p>
              <p className="col-span-2 flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                Account Number
                <span className="tracking-[5] font-semibold text-muted-foreground text-sm lg:text-lg">
                  00701017502051
                </span>
              </p>
              <p className="flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                VAT Number
                <span className="tracking-wide font-semibold text-muted-foreground text-sm lg:text-lg">606683203</span>
              </p>
              <p className="flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                Swift Code<span className="font-semibold text-muted-foreground text-sm lg:text-lg">NARBNPKA</span>
              </p>
              <p className="flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                Bank Name<span className="font-medium text-muted-foreground text-sm lg:text-lg">Nabil Bank Ltd.</span>
              </p>
              <p className="flex flex-col bg-muted/60 text-muted-foreground/80 border border-border p-3 lg:px-4 rounded-lg">
                Branch<span className="font-medium text-muted-foreground text-sm lg:text-lg">Kathmandu</span>
              </p>
            </div>
            <Link
              href="https://www.nabilbank.com"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-muted-foreground">
              www.nabilbank.com
            </Link>
          </div>
          <div className="flex flex-col items-center justify-between gap-4 p-6 border-2 border-border rounded-xl shadow-md lg:col-span-2 lg:order-1">
            <Image
              width={400}
              height={400}
              src="/icons/sriyog.svg"
              alt="SRIYOG Consulting"
              className="h-16 lg:h-32 w-full max-w-lg object-contain"
            />
            <div className="w-full">
              <h3 className="text-sm font-semibold text-muted-foreground tracking-wider mt-2 mb-4">
                Explore More Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {otherServices.map((service) => (
                  <Link
                    key={service.id}
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative group bg-card text-card-foreground border border-border rounded-md p-6 cursor-pointer">
                    <div className="relative h-12 flex items-center justify-center transition-opacity duration-300 opacity-100 group-hover:opacity-0">
                      <Image
                        fill
                        src={service.src}
                        alt={service.title}
                        loading="lazy"
                        sizes="144px"
                        className="object-contain h-full w-full mx-auto"
                      />
                    </div>
                    <div className="absolute inset-0 p-6 flex flex-col items-center justify-center transition duration-300 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-6">
                      <span className="text-md">{service.title}</span>
                      <span className="text-sm text-muted-foreground">{service.desc}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-4 text-sm font-medium text-primary">
              <Link href="/contact" className="hover:underline">
                Have Any Queries?
              </Link>
              <Link href="/feedback" className="hover:underline">
                Send Us Feedback.
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
