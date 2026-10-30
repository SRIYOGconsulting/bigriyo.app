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
      <div className="max-w-7xl mx-auto px-4 lg:px-0 mt-4 mb-8 md:my-12">
        <div className="mb-4 md:mb-8 font-semibold text-center">
          <p className="text-lg md:text-xl text-muted-foreground">Our Payment Gateway</p>
          <p className="hidden md:block text-3xl">
            Transfer the payment to our bank account or use the QR code directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
          <div className="flex flex-col items-center justify-between gap-4 p-6 border-2 border-border rounded-xl shadow-md">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Bank Account Details
            </h3>
            <Image
              width={600}
              height={800}
              src="/payment/1.png"
              alt="Sriyog Consulting Logo"
              className="w-48 lg:w-64 object-contain"
            />

            <div className="grid grid-cols-2 gap-2 text-xs lg:text-sm w-full max-w-md">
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
                Branch<span className="font-medium text-muted-foreground text-sm lg:text-lg">Kathmandu, Nepal</span>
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

          <div className="flex flex-col items-center justify-between gap-4 p-6 border-2 border-border rounded-xl shadow-md w-full lg:w-auto">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Scan & Pay</span>
            <Image
              width={400}
              height={700}
              src="/payment/1.webp"
              alt="Payment QR"
              className="border border-border object-contain rounded-lg"
            />
            <span className="text-xs text-muted-foreground">Supported via Mobile Banking</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
