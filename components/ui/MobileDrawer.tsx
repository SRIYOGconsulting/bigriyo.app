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
        className={`${isOpen ? "translate-x-0" : "-translate-x-full"} fixed top-0 left-0 bottom-0 h-dvh w-64 md:w-72 flex flex-col justify-between p-6 bg-background border-r border-border z-50 transition-transform duration-300 ease-in-out lg:hidden`}>
        <div className="flex items-center justify-between gap-2 shrink-0 mb-12">
          <AppLogo fullName={false} />
          <button type="button" onClick={toggleTheme} className="cursor-pointer shrink-0">
            <div className="relative w-8 h-8 bg-secondary rounded-full">
              {isDark ? (
                <Image fill src="/icons/sun.svg" alt="sun" sizes="24px" className="p-2" />
              ) : (
                <Image fill src="/icons/moon.svg" alt="moon" sizes="24px" className="p-2" />
              )}
            </div>
          </button>
        </div>

        <div className="flex flex-col flex-1 min-h-0 gap-6 overflow-y-auto pr-2">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeDrawer}
              className="pb-2 border-b border-border font-medium shrink-0">
              {item.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 shrink-0">
          <Link
            href="/book"
            onClick={closeDrawer}
            className="text-center font-medium border-2 border-secondary w-full p-2 rounded-lg bg-secondary text-secondary-foreground">
            Book a Service
          </Link>
          <Link
            href={`${user ? "/profile" : "/login"}`}
            onClick={closeDrawer}
            className="text-center font-medium border-2 border-secondary w-full p-2 rounded-lg text-secondary dark:text-foreground">
            {`${user ? "View Profile" : "Vendor Login"}`}
          </Link>
        </div>

        <div className="space-y-4 border-t border-border pt-4 mt-4 shrink-0">
          <p className="text-xs font-medium text-muted-foreground text-center">Connect with us</p>
          <div className="flex items-center justify-center gap-2">
            {socialLinks.map((social) => (
              <Link
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-8 h-8 p-4 rounded-full bg-muted"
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
      </aside>
    </>
  );
};

export default MobileDrawer;
