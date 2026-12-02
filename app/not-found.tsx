import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | BIGRIYO",
  description: "The page you were looking for wasn't found on BIGRIYO."
};

const NotFound = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12 min-h-screen flex flex-col items-center justify-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">404 Error</span>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-md text-muted-foreground text-sm">
        Sorry, we couldn’t find the page you were looking for.
      </p>
      <div className="mt-6 flex items-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity">
          Back to Home
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
