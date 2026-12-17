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
          heading="BIGRIYO Account"
          subHeading="Manage your free account or update account details. Explore everything we have to offer."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="hidden lg:flex flex-col justify-between gap-6 shadow-xl rounded-bl-2xl rounded-tl-2xl p-12 lg:p-16 border border-border">
            <div className="space-y-4">
              <AppLogo fullName={true} />
              <p className="text-lg font-semibold leading-relaxed">
                Connecting you with reliable, vetted, and skilled repair professionals across Nepal.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We are building Nepal’s premier, technology-driven repair service platform; setting national standards
                for safety, transparency, quality, and convenience in every home and business interaction.
              </p>
            </div>

            <div className="relative h-64 w-full my-2">
              <Image
                fill
                src="/auth/banner/1.webp"
                alt="BIGRIYO Repair Services"
                sizes="50vw"
                className="object-cover rounded-xl"
              />
            </div>

            <div className="space-y-5 text-sm leading-relaxed">
              <p className="font-medium">
                Headquartered in Kamalpokhari, Kathmandu, BIGRIYO bridges the gap between customers and skilled local
                technicians; expanding from the Kathmandu Valley into major urban centers across Nepal.
              </p>

              <ul className="space-y-3 text-muted-foreground list-disc list-inside text-xs">
                <li>Comprehensive home, office, and commercial solutions.</li>
                <li>Intelligent AI-driven matching for your repair needs.</li>
                <li>Verified and insured service professionals.</li>
              </ul>
            </div>
            <p className="text-xs text-muted-foreground border-t border-border pt-4">
              Backed by continuous quality assurance, strict onboarding standards, and verified customer reviews to
              ensure prompt, reliable service every single time.
            </p>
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
