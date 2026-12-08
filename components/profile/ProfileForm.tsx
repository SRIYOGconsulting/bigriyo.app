"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import { countries } from "@/constants";
import { useEffect, useState } from "react";
import useStatus from "@/context/Status";
import Image from "next/image";
import useAuth from "@/context/Auth";
import { CountryOption } from "@/types";

const initialFormData = {
  fullName: "",
  email: "",
  countryCode: "Nepal (+977)" as CountryOption,
  phone: ""
};

const ProfileForm = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const { showStatus } = useStatus();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({ ...prev, fullName: user.name, email: user.email, phone: user.phone }));
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleClearForm = () => setFormData(initialFormData);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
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

      showStatus("success", "Profile Updated Successfully!");
      handleClearForm();
    } catch (err) {
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <div className="flex flex-col items-center gap-4 lg:gap-12 rounded-lg p-8 border-2 border-border shadow-md">
      <h3 className="text-xl md:text-2xl font-semibold">Update Your Profile</h3>
      <form onSubmit={handleSubmit} className="space-y-4 text-sm w-full">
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

        <div className="grid md:grid-cols-2 gap-4">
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
        <div className="flex items-center justify-between gap-4 mt-4 lg:mt-12">
          <button
            type="button"
            onClick={handleClearForm}
            className="inline-flex items-center gap-2 font-medium text-foreground cursor-pointer transition-colors hover:text-failure">
            <Image width={32} height={32} src="/icons/sync.svg" alt="clear" className="w-4 h-4" />
            Clear
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg cursor-pointer transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Update
          </button>
        </div>
        <footer className="text-xs text-muted-foreground text-center mt-4">
          Please do not submit passwords or sensitive information through this form.
        </footer>
      </form>
    </div>
  );
};

export default ProfileForm;
