"use client";

import { navLinks, socialLinks } from "@/constants";
import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";
import useAuth from "@/context/Auth";

type MobileDrawerProps = {
  isOpen: boolean;
  isDark: boolean;
  toggleTheme: () => void;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const MobileDrawer: React.FC<MobileDrawerProps> = ({ isOpen, setIsOpen, isDark, toggleTheme }) => {
  const { user } = useAuth();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeDrawer = () => setIsOpen(false);

  return (
    <>
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={`${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"} fixed inset-0 w-screen h-screen bg-black/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden z-50`}
      />

      <aside
        className={`${isOpen ? "translate-x-0" : "-translate-x-full"} absolute top-0 left-0 bottom-0 h-dvh w-72 max-w-[85vw] bg-background border-r border-border z-50 transition-transform duration-300 ease-in-out lg:hidden`}>
        <div className="flex flex-col justify-between h-full p-6 overflow-y-auto">
          <div className="space-y-8">
            <div className="flex justify-between items-center shrink-0">
              <AppLogo className="text-lg md:text-xl" />
              <button onClick={closeDrawer} className="p-1 bg-secondary rounded-full" aria-label="Close menu">
                <Image width={16} height={16} src="/icons/cross.svg" alt="cross" />
              </button>
            </div>

            <div className="flex flex-col gap-6">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeDrawer}
                  className="pb-2 border-b border-border font-medium">
                  {item.title}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-between gap-2 w-full cursor-pointer">
              <span className="font-medium">{isDark ? "Light Mode" : "Dark Mode"}</span>
              <div className="bg-secondary p-2 rounded-full">
                {isDark ? (
                  <Image width={16} height={16} src="/icons/sun.svg" alt="sun" />
                ) : (
                  <Image width={16} height={16} src="/icons/moon.svg" alt="moon" />
                )}
              </div>
            </button>

            <div className="flex flex-col gap-2">
              <Link
                href="/book"
                onClick={closeDrawer}
                className="text-center font-medium border-2 border-secondary w-full px-4 py-2.5 rounded-lg bg-secondary text-secondary-foreground">
                Book a Service
              </Link>
              <Link
                href={`${user ? "/profile" : "/login"}`}
                onClick={closeDrawer}
                className="text-center font-medium border-2 border-secondary w-full px-4 py-2.5 rounded-lg text-secondary dark:text-foreground">
                {`${user ? "View Profile" : "Vendor Login"}`}
              </Link>
            </div>
          </div>

          <div className="border-t border-border shrink-0">
            <p className="text-xs font-medium text-muted-foreground my-4 text-center">Connect with us</p>
            <div className="flex items-center justify-center gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative w-8 h-8 p-4 rounded-full bg-muted shrink-0"
                  aria-label={social.label}>
                  <Image
                    fill
                    sizes="36px"
                    src={social.path}
                    alt={social.label}
                    className="object-contain p-2 dark:invert"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default MobileDrawer;
