import AppLogo from "@/components/ui/AppLogo";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "User Account | BIGRIYO",
  description: "Manage your user account at BIGRIYO."
};

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <>
      <Ribbon name="User Account" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 md:my-24 lg:my-12 px-4 md:px-24 lg:px-0">
        <Heading
          heading="Join Us At BIGRIYO"
          subHeading="Create your free account or update account details. Start exploring everything we have to offer today."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="hidden lg:flex flex-col justify-between gap-6 shadow-xl rounded-bl-2xl rounded-tl-2xl p-12 lg:p-16 border border-border">
            <div className="flex items-center gap-4">
              <AppLogo className="hidden" />
              <div className="font-bold">
                <p className="text-2xl tracking-wide">BIGRIYO</p>
                <h3 className="text-xl text-muted-foreground">Professional Repairing Services</h3>
              </div>
            </div>

            <p className="text-lg font-semibold leading-relaxed">
              Connecting you with reliable, vetted, and skilled repair professionals across Nepal.
            </p>

            <div className="relative h-72 w-full my-6">
              <Image
                fill
                src="/auth/banner/1.webp"
                alt="BIGRIYO Repair Services"
                sizes="480px"
                className="object-cover rounded-xl"
              />
            </div>

            <div className="space-y-6 text-sm leading-relaxed">
              <p className="font-medium">
                Based in Kamalpokhari, Kathmandu, BIGRIYO is a smart, tech-driven platform designed to make hiring
                repair services transparent, efficient, and hassle-free.
              </p>

              <ul className="space-y-3 text-muted-foreground list-disc list-inside text-xs">
                <li>Comprehensive home, office, and commercial solutions.</li>
                <li>Intelligent AI-driven matching for your repair needs.</li>
                <li>Verified and insured service professionals.</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-8 border border-border shadow-xl rounded-xl lg:rounded-2xl lg:rounded-bl-none lg:rounded-tl-none p-4 md:p-16">
            {children}
            <footer className="text-xs text-muted-foreground">
              BIGRIYO Repairing Services 2018 - {new Date().getFullYear()}
            </footer>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthLayout;
