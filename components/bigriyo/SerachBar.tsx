"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import useStatus from "@/context/Status";
import { filterServices } from "@/lib/service";

interface ServiceSearchBarProps {
  initialQuery: string;
}

const ServiceSearchBar: React.FC<ServiceSearchBarProps> = ({ initialQuery }) => {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { showStatus } = useStatus();
  const router = useRouter();
  const results = filterServices(debouncedQuery);

  useEffect(() => {
    if (!searchQuery || searchQuery.length < 2) {
      setShowSuggestions(false);
      return;
    }
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleRedirect = (url: string) => {
    setSearchQuery("");
    setDebouncedQuery("");
    setShowSuggestions(false);
    router.push(`/bigriyo${url}`);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const currentValue = e.target.value;
    if (currentValue !== "") {
      setSearchQuery(currentValue);
      setShowSuggestions(true);
    } else handleRedirect("");
  };

  const handleKeydown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    if (searchQuery.trim().length < 2) showStatus("info", "Please filter by a longer term.");
    else handleRedirect(`?query=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 bg-card border border-border rounded-lg p-4 shadow-sm transition-all duration-300 focus-within:border-primary">
        <Image width={16} height={16} src="/icons/search.svg" alt="search" />
        <input
          type="text"
          value={searchQuery}
          onChange={handleChange}
          onKeyDown={handleKeydown}
          placeholder="Search services..."
          className="w-full text-sm text-foreground outline-none placeholder:text-muted-foreground bg-transparent"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => handleRedirect("/")}
            className="bg-failure/50 rounded p-1 cursor-pointer hover:bg-failure/70 transition-colors"
            aria-label="Clear text">
            <Image width={12} height={12} src="/icons/cross.svg" alt="cross" />
          </button>
        )}
      </div>

      {showSuggestions && results.length > 0 && (
        <div className="absolute left-0 right-0 mt-2 bg-card border-2 border-border rounded-lg shadow-lg overflow-hidden z-20 max-h-50 md:max-h-100 overflow-y-auto">
          {results.map((service) => (
            <div
              key={service.slug}
              onClick={() => handleRedirect(`/${service.slug}`)}
              className="flex items-center justify-between cursor-pointer pl-2 pr-4 py-2 border-b border-border last:border-none transition-colors hover:bg-muted/50">
              <div className="flex items-center gap-2">
                <div className="relative h-12 w-12">
                  <Image
                    fill
                    loading="lazy"
                    src={service.image}
                    sizes="144px"
                    className="rounded-md object-cover"
                    alt="Service Thumbnail"
                  />
                </div>
                <span className="truncate tracking-wide font-semibold text-sm text-foreground">{service.name}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-amber-500 text-md">★</span>
                <span className="text-sm font-medium">{service.rating}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServiceSearchBar;
