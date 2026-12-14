"use client";

import { useRouter } from "next/navigation";
import useAuth from "@/context/Auth";
import Image from "next/image";
import { formatDateTime } from "@/utils/date";
import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import { countries } from "@/constants";
import { useEffect, useState } from "react";
import useStatus from "@/context/Status";
import { CountryOption } from "@/types";
import Link from "next/link";

const initialFormData = {
  fullName: "",
  email: "",
  countryCode: "Nepal (+977)" as CountryOption,
  phone: ""
};

const ProfileClient = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();
  const { user, loading, logout, updateUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.push("/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({ ...prev, fullName: user.name, email: user.email, phone: user.phone }));
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleClearForm = () =>
    setFormData({
      ...initialFormData,
      fullName: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    });

  const handleLogout = async () => {
    try {
      const logoutSuccess = await logout();
      if (logoutSuccess) {
        showStatus("success", "Profile Logged Out Successfully!");
        setIsOpen(false);
      } else showStatus("error", "Failed to log out profile!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (isNameInvalid(formData.fullName)) {
      showStatus("error", "Invalid Name!");
      return;
    }

    const errEmail = isEmailInvalid(formData.email);
    if (errEmail) {
      showStatus("error", errEmail);
      return;
    }

    const errPhoneNumber = isPhoneNumberInvalid(formData.countryCode, formData.phone);
    if (errPhoneNumber) {
      showStatus("error", errPhoneNumber);
      return;
    }

    try {
      const updateSuccess = await updateUser({
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone
      });
      if (updateSuccess) {
        showStatus("success", "Profile Updated Successfully!");
        setIsOpen(false);
      } else showStatus("error", "Failed to update profile!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  if (!user) return null;

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full">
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
              {user.name}
              <span className="text-amber-500 text-base lg:text-lg"> {user.role === "provider" ? "★" : ""}</span>
            </p>
            <span className="text-sm md:text-base font-medium text-muted-foreground">{user.email}</span>
          </div>
        </div>
        <div className="flex flex-col gap-2 md:gap-4">
          <span className="text-xs text-muted-foreground">Last Login: {formatDateTime(user.lastLoggedAt)}</span>
          <button
            onClick={handleLogout}
            disabled={loading}
            className="w-full cursor-pointer py-2 bg-failure/75 text-failure-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-failure">
            Log Out
          </button>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground mt-8 mb-2 md:mb-12">
        Member Since {formatDateTime(user.createdAt)}
      </p>

      <h3
        onClick={() => setIsOpen((prev) => !prev)}
        className={`${isOpen ? "border-t border-border py-8 md:py-12 pointer-events-none" : "cursor-pointer border bg-muted/50 rounded-full px-6 py-3 border-border hover:bg-primary hover:border-solid hover:text-primary-foreground"} w-full text-center text-xl md:text-2xl font-semibold`}>
        Update Your Profile
      </h3>
      <form onSubmit={handleSubmit} className={isOpen ? "text-sm w-full" : "hidden"}>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="fullName" className="font-medium">
              Full Name <span className="text-failure">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="Madan Tamang"
              value={formData.fullName}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">
              Email <span className="text-failure">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="madan@sriyog.com"
              value={formData.email}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="countryCode" className="font-medium">
              Country Code <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                name="countryCode"
                required
                value={formData.countryCode}
                onChange={handleChange}
                className={`${inputStyles} appearance-none pr-8`}>
                {countries.map((country, index) => (
                  <option key={index} value={country}>
                    {country}
                  </option>
                ))}
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="phone" className="font-medium">
              Phone <span className="text-failure">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              required
              placeholder={formData.countryCode}
              value={formData.phone}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>
        </div>
        <div className="flex items-center justify-between gap-4 mb-4 mt-8">
          <button
            type="button"
            onClick={() => {
              handleClearForm();
              setIsOpen(false);
            }}
            className="px-6 py-2 bg-failure/75 text-failure-foreground font-semibold rounded-lg cursor-pointer transition-colors hover:bg-failure">
            Close
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg cursor-pointer transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Update
          </button>
        </div>
        <div className="flex justify-center">
          <Link href="/verify" className="text-primary text-sm">
            Change Password
          </Link>
        </div>
      </form>
    </>
  );
};

export default ProfileClient;
