"use client";

import useStatus from "@/context/Status";
import { isEmailInvalid } from "@/utils/validate";
import { useState } from "react";

const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const { showStatus } = useStatus();

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const errEmail = isEmailInvalid(email);
      if (errEmail) {
        showStatus("error", errEmail);
        return;
      }

      showStatus("info", "Coming Soon!");
    } catch {
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-secondary text-secondary-foreground py-4 md:py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-4 lg:px-0 gap-4">
        <h2 className="font-semibold italic text-2xl md:text-4xl text-center md:text-left w-full md:w-auto">
          Join our Newsletter
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 w-full max-w-md lg:max-w-lg bg-background text-foreground p-2 rounded-lg">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            required
            className="w-full h-10 md:h-12 px-2 md:px-4 border-none outline-none bg-transparent placeholder:text-muted-foreground text-sm md:text-base focus:ring-0"
          />
          <button
            type="submit"
            disabled={loading}
            className="h-10 md:h-12 px-4 md:px-6 rounded-md bg-secondary text-secondary-foreground font-medium hover:bg-primary hover:text-primary-foreground transition-colors disabled:opacity-50 cursor-pointer">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default NewsLetter;
