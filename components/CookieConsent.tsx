"use client";

import useCookie from "@/context/Cookie";

const CookieConsent = () => {
  const { visible, accept, decline } = useCookie();
  if (!visible) return null;

  return (
    <div className="fixed bottom-2 left-2 right-2 z-20 text-xs md:text-sm w-auto md:w-72 bg-secondary rounded-xl p-3 text-center text-secondary-foreground shadow-xl">
      <p className="md:leading-relaxed">
        We use cookies to improve your experience. By continuing to use this site, you agree to our use of cookies.
      </p>
      <div className="mt-3 flex w-full items-center justify-center gap-3">
        <button
          className="rounded md:rounded-lg bg-white px-2 py-1 md:px-4 md:py-2 transition hover:bg-gray-100 text-black"
          onClick={decline}>
          Decline
        </button>
        <button
          className="rounded md:rounded-lg bg-white px-2 py-1 md:px-4 md:py-2 transition hover:bg-gray-100 text-black"
          onClick={accept}>
          Accept
        </button>
      </div>
    </div>
  );
};

export default CookieConsent;
