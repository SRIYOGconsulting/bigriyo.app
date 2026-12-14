"use client";

import { useState } from "react";
import { navLinks } from "@/constants";
import MobileDrawer from "@/components/ui/MobileDrawer";
import { usePathname } from "next/navigation";
import AppLogo from "@/components/ui/AppLogo";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/hooks";
import useAuth from "@/context/Auth";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const pathname = usePathname();
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background transition-colors">
      {visible && (
        <div className="w-full bg-secondary text-secondary-foreground">
          <div className="max-w-7xl mx-auto py-2 px-4 lg:px-0 flex items-center justify-between md:justify-center gap-2 md:gap-8 text-sm font-semibold">
            <div className="md:hidden flex items-center gap-2">
              <p>Festive Season Offer!</p>
              <span className="inline-block rounded bg-primary px-1 py-0.25 text-xs text-primary-foreground">-10%</span>
            </div>
            <p className="hidden md:block">BIGRIYO is currently offering 10% discount for Christmas & New Year.</p>
            <div className="flex items-center gap-2 shrink-0 text-xs text-secondary-foreground">
              <Link
                href="/bigriyo"
                onClick={() => setVisible(false)}
                className="rounded-full border border-secondary-foreground cursor-pointer transition-colors px-2 py-0.5 md:px-3 md:py-1 hover:bg-primary hover:border-primary">
                Check it out
              </Link>
              <button
                onClick={() => setVisible(false)}
                aria-label="Dismiss banner"
                className="rounded-full border border-secondary-foreground cursor-pointer transition-colors p-1 md:p-1.5 hover:bg-failure hover:border-failure">
                <Image width={12} height={12} src="/icons/cross.svg" alt="cross" />
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 lg:px-0 flex items-center justify-between py-2 lg:py-4">
        <AppLogo fullName={false} />
        <div className="flex items-center gap-2 md:gap-4 lg:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${pathname === link.href ? "text-secondary font-semibold border-b-2 border-secondary hover:border-primary" : "font-medium text-foreground"} hidden lg:block hover:text-primary transition-colors`}>
              {link.title}
            </Link>
          ))}

          <Link
            href="/book"
            className={`border-2 px-4 py-2 rounded-md font-medium transition-colors ${pathname === "/book" ? "border-border" : "border-secondary"} hidden lg:block text-secondary-foreground bg-secondary hover:bg-transparent dark:hover:text-foreground hover:text-secondary`}>
            Book a Service
          </Link>

          <div className={`flex ${user ? "" : "flex-row-reverse lg:gap-6"} items-center gap-2 md:gap-4`}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-full bg-secondary cursor-pointer shrink-0">
              {isDark ? (
                <Image width={16} height={16} src="/icons/sun.svg" alt="sun" />
              ) : (
                <Image width={16} height={16} src="/icons/moon.svg" alt="moon" />
              )}
            </button>

            {user ? (
              <Link
                href="/profile"
                className={`border ${pathname === "/profile" ? "border-border" : "border-secondary"} rounded-full p-1`}>
                <Image
                  width={20}
                  height={20}
                  src="/auth/1.webp"
                  alt={user.name}
                  className="object-cover aspect-square"
                />
              </Link>
            ) : (
              <Link
                href="/login"
                className={`border-2 px-4 py-2 rounded-md font-medium transition-colors ${pathname === "/login" ? "border-border" : "border-secondary"} hidden lg:block text-secondary hover:text-secondary-foreground dark:text-foreground hover:bg-secondary`}>
                Vendor Login
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="p-1 rounded bg-secondary block lg:hidden shrink-0 cursor-pointer">
            {isOpen ? (
              <Image width={24} height={24} src="/icons/cross.svg" alt="cross" />
            ) : (
              <Image width={24} height={24} src="/icons/hamburger.svg" alt="menu" />
            )}
          </button>
        </div>
      </div>

      <MobileDrawer isOpen={isOpen} setIsOpen={setIsOpen} isDark={isDark} toggleTheme={toggleTheme} />
    </header>
  );
};

export default NavBar;
