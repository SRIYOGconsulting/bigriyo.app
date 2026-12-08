import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | BIGRIYO",
  description: "The page you were looking for wasn't found on BIGRIYO."
};

const NotFound = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12 min-h-[80vh] flex flex-col items-center justify-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-failure">404 Error</span>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Page not found!</h1>
      <p className="text-center mt-2 mb-6 text-muted-foreground text-sm">
        Sorry, we couldn’t find the page you were looking for.
      </p>
      <Link
        href="/"
        className="px-6 py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
        Back to Home
      </Link>
    </main>
  );
};

export default NotFound;
