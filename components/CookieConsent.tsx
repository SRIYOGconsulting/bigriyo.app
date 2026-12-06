"use client";

import useCookie from "@/context/Cookie";

const CookieConsent = () => {
  const { visible, accept, decline } = useCookie();
  if (!visible) return null;

  return (
    <div className="fixed bottom-2 left-2 right-2 z-20 text-xs md:text-sm w-auto md:w-72 space-y-4 bg-secondary rounded-md p-3 text-center shadow-xl">
      <p className="md:leading-relaxed text-secondary-foreground">
        We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies.
      </p>
      <div className="flex w-full items-center justify-center gap-4">
        <button
          className="cursor-pointer bg-background rounded border border-border px-2 py-1 md:px-4 md:py-2 transition hover:bg-secondary"
          onClick={decline}>
          Decline
        </button>
        <button
          className="cursor-pointer bg-background rounded border border-border px-2 py-1 md:px-4 md:py-2 transition hover:bg-secondary"
          onClick={accept}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
