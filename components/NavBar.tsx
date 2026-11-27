"use client";

import { useState } from "react";
import { navLinks } from "@/constants";
import MobileDrawer from "@/components/navbar/MobileDrawer";
import PromoBar from "@/components/navbar/PromoBar";
import { usePathname } from "next/navigation";
import AppLogo from "@/components/ui/AppLogo";
import Image from "next/image";
import Link from "next/link";
import useTheme from "@/hooks/theme";
import useAuth from "@/context/Auth";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const pathname = usePathname();
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background transition-colors">
      <PromoBar />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 flex items-center justify-between py-2 lg:py-4">
        <AppLogo className="text-lg lg:text-xl" />
        <div className="hidden lg:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${pathname === link.href ? "text-secondary font-semibold border-b-2 border-secondary hover:border-primary" : "font-medium text-foreground"} hover:text-primary transition-colors`}>
              {link.title}
            </Link>
          ))}
          <Link
            href="/book"
            className={`border-2 px-4 py-2 rounded-md font-medium transition-colors ${pathname === "/book" ? "border-border" : "border-secondary"} text-secondary-foreground bg-secondary hover:bg-transparent dark:hover:text-foreground hover:text-secondary`}>
            Book a Service
          </Link>
          {user ? (
            <Link
              href="/logout"
              className={`border ${pathname === "/logout" ? "border-border" : "border-secondary"} rounded-full p-1`}>
              <Image width={24} height={24} src="/auth/1.webp" alt={user.name} className="object-cover aspect-square" />
            </Link>
          ) : (
            <Link
              href="/login"
              className={`border-2 px-4 py-2 rounded-md font-medium transition-colors ${pathname === "/login" ? "border-border" : "border-secondary"} text-secondary hover:text-secondary-foreground dark:text-foreground hover:bg-secondary`}>
              Vendor Login
            </Link>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="hidden lg:flex p-2 rounded-full bg-secondary border border-border bg-card text-foreground hover:border-primary transition-all items-center justify-center w-9 h-9 cursor-pointer shrink-0">
            {isDark ? (
              <Image width={24} height={24} src="/icons/sun.svg" alt="sun" />
            ) : (
              <Image width={24} height={24} src="/icons/moon.svg" alt="moon" />
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="p-1 rounded bg-secondary flex lg:hidden items-center justify-center w-8 h-8 shrink-0 cursor-pointer">
          {isOpen ? (
            <Image width={24} height={24} src="/icons/cross.svg" alt="cross" />
          ) : (
            <Image width={24} height={24} src="/icons/hamburger.svg" alt="menu" />
          )}
        </button>
      </div>

      <MobileDrawer isOpen={isOpen} setIsOpen={setIsOpen} isDark={isDark} toggleTheme={toggleTheme} />
    </header>
  );
};

export default NavBar;
