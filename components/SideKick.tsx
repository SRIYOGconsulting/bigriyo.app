"use client";

import { useEffect, useState } from "react";
import useCookie from "@/context/Cookie";
import Image from "next/image";
import Link from "next/link";

const SideKick = () => {
  const [showBackToTopBtn, setShowBackToTopBtn] = useState(false);
  const { visible, accept, decline } = useCookie();

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTopBtn(window.scrollY > window.innerHeight * 2);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {visible && (
        <div className="fixed bottom-2 left-2 right-2 z-20 w-auto md:w-72 space-y-4 bg-secondary rounded-md p-3 text-center shadow-xl">
          <p className="md:leading-relaxed text-secondary-foreground text-sm font-medium">
            We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies.
          </p>
          <div className="flex w-full items-center justify-center gap-4">
            <button
              className="cursor-pointer text-xs bg-secondary-foreground font-medium rounded-md border border-border px-3 py-2 md:px-4 md:py-2 transition hover:bg-secondary text-failure"
              onClick={decline}>
              Decline
            </button>
            <button
              className="cursor-pointer text-xs bg-secondary-foreground font-medium rounded-md border border-border px-3 py-2 md:px-4 md:py-2 transition hover:bg-secondary text-secondary"
              onClick={accept}>
              Accept
            </button>
          </div>
        </div>
      )}
      <div className={`fixed right-2 z-20 flex flex-col items-center ${visible ? "bottom-48" : "bottom-12"}`}>
        <Link
          href="tel:+9779852024365"
          className="relative group cursor-pointer bg-secondary p-3 rounded-full shadow-lg">
          <div className="absolute inset-0 rounded-full bg-secondary opacity-0 group-hover:opacity-75 transition pointer-events-none" />
          <Image
            width={32}
            height={32}
            src="/icons/ring.svg"
            alt="phone"
            className="w-6 h-6 md:w-8 md:h-8 animate-phone-ring"
          />
        </Link>

        <Link
          href="https://wa.me/9779852024365"
          className="cursor-pointer bg-secondary p-3 rounded-full animate-bounce mt-6 mb-2 shadow-lg">
          <Image width={32} height={32} src="/icons/whatsapp.svg" alt="whatsapp" className="w-6 h-6 md:w-8 md:h-8" />
        </Link>

        {showBackToTopBtn && (
          <button
            onClick={scrollToTop}
            aria-label="Scroll to Top"
            className="cursor-pointer bg-secondary/40 shadow-xl border border-secondary/80 p-3 rounded-full">
            <Image width={32} height={32} src="/icons/up.svg" alt="back-to-top" className="w-6 h-6 md:w-8 md:h-8" />
          </button>
        )}
      </div>
    </>
  );
};

export default SideKick;
