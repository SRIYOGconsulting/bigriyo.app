"use client";

import { useRouter } from "next/navigation";
import useAuth from "@/context/Auth";
import Image from "next/image";
import { useEffect } from "react";
import { formatDateTime } from "@/utils/date";

const ProfileDetails = () => {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  if (!user) return null;

  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full border-2 border-border rounded-lg p-4 md:p-8">
      <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8">
        <div className="relative h-32 w-32 border border-border rounded-full shrink-0">
          <Image
            fill
            src="/auth/1.webp"
            alt={user.name}
            sizes="144px"
            className="w-full h-full object-cover aspect-square"
          />
        </div>
        <div className="flex flex-col items-center md:items-start">
          <p className="flex items-center gap-1 text-xl lg:text-2xl font-semibold">
            {user.name} {user.role === "provider" ? "★" : ""}
          </p>
          <span className="text-sm md:text-base font-medium text-muted-foreground">{user.email}</span>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-8">
          <p className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground">Joined At</span>
            <span className="text-xs md:text-sm">{formatDateTime(user.createdAt)}</span>
          </p>
          <p className="flex flex-col items-center">
            <span className="text-xs text-muted-foreground">Logged At</span>
            <span className="text-xs md:text-sm">{formatDateTime(user.lastLoggedAt)}</span>
          </p>
        </div>
        <button
          onClick={logout}
          disabled={loading}
          className="w-full py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
          Log Out
        </button>
      </div>
    </div>
  );
};

export default ProfileDetails;
