import Ribbon from "@/components/ui/Ribbon";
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
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-16">
        <h3 className="text-2xl md:text-3xl text-center mb-12 md:mb-2 font-bold tracking-tight">Our Payment Gateway</h3>
        <p className="hidden md:block text-2xl text-muted-foreground text-center mb-24">
          Transfer the payment to our bank account or use the QR code directly.
        </p>

        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 bg-card border border-border p-8 md:p-12 rounded-2xl shadow-sm relative overflow-hidden">
          <div className="space-y-8 w-full lg:w-auto">
            <div className="p-4 bg-background border border-border rounded-xl inline-block shadow-xs">
              <Image
                width={600}
                height={800}
                src="/payment/1.png"
                alt="Sriyog Consulting Logo"
                className="w-48 md:w-64 mx-auto lg:mx-0 object-contain"
              />
            </div>

            <div className="space-y-3.5 md:text-xl border-l-2 border-primary/40 pl-4">
              <p>
                Account Name: <span className="font-semibold text-foreground">Sriyog Consulting Pvt Ltd.</span>
              </p>
              <p className="font-mono text-base md:text-lg">
                Account Number: <span className="font-semibold text-foreground">00701017502051</span>
              </p>
              <p>
                Branch: <span className="font-medium text-foreground">Kathmandu</span>
              </p>
              <p className="font-mono text-sm md:text-base">
                SWIFT CODE: <span className="font-semibold text-foreground">NARBNPKA</span>
              </p>
              <p>
                URL:{" "}
                <Link
                  href="https://www.nabilbank.com"
                  target="_blank"
                  rel="noreferrer"
                  className="underline text-primary hover:opacity-80 transition-opacity">
                  www.nabilbank.com
                </Link>
              </p>
            </div>

            <div className="inline-block bg-muted/60 border border-border px-4 py-2.5 rounded-lg text-lg md:text-xl font-medium">
              VAT Number: <span className="font-semibold text-foreground">606683203</span>
            </div>
          </div>

          <div className="flex flex-col items-center p-6 bg-background border border-border rounded-xl shadow-xs w-full lg:w-auto">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              Scan & Pay
            </span>
            <Image
              width={400}
              height={700}
              src="/payment/1.webp"
              alt="Payment QR"
              className="bg-card p-3 border border-border object-contain rounded-lg w-64 h-64 md:w-72 md:h-72"
            />
            <span className="text-xs text-muted-foreground mt-4">Supported via Mobile Banking</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
