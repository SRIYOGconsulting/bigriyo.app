"use client";

import { useRouter } from "next/navigation";
import useAuth from "@/context/Auth";
import Image from "next/image";
import { useEffect } from "react";
import { formatDateTime } from "@/utils/date";

const LogOut = () => {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  return !user ? null : (
    <>
      <header className="flex flex-col items-center gap-8 w-full">
        <h3 className="text-xl md:text-3xl font-bold">Current Session</h3>
      </header>
      <div className="flex flex-col items-center w-full">
        <div className="relative h-48 w-48 border-2 border-border rounded-full overflow-hidden">
          <Image
            fill
            src="/auth/1.webp"
            alt={user.name}
            sizes="144px"
            className="w-full h-full object-cover aspect-square"
          />
        </div>
        <div className="flex flex-col items-center my-4 lg:my-12">
          <p className="flex items-center gap-1 text-xl lg:text-2xl font-semibold">
            {user.name} {user.role === "provider" ? "★" : ""}
          </p>
          <span className="text-sm md:text-lg font-medium text-muted-foreground">{user.email}</span>
        </div>
        <div className="flex items-center justify-between gap-2 w-full">
          <p className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground">Joined At</span>
            <span className="text-xs md:text-sm">{formatDateTime(user.createdAt)}</span>
          </p>
          <p className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground">Logged At</span>
            <span className="text-xs md:text-sm">{formatDateTime(user.lastLoggedAt)}</span>
          </p>
        </div>
      </div>
      <button
        onClick={logout}
        disabled={loading}
        className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
        Log Out
      </button>
    </>
  );
};

export default LogOut;
