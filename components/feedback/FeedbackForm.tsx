"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import { useEffect, useRef, useState } from "react";
import useStatus from "@/context/Status";
import { countries } from "@/constants";
import Image from "next/image";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";
import { CountryOption } from "@/types";
import { useRouter } from "next/navigation";

const initialFormData = {
  fullName: "",
  organization: "",
  designation: "",
  phone: "",
  email: "",
  country: "Nepal (+977)" as CountryOption,
  headshot: null as File | null,
  service: "Website Development",
  message: ""
};

const FeedbackForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);
  const headshotInputRef = useRef<HTMLInputElement | null>(null);

  const { showStatus } = useStatus();
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
  }, [user, router]);

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      ...prev,
      fullName: user.name || "",
      email: user.email || "",
      phone: user.phone || ""
    }));
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleClearForm = () => {
    setFormData({
      ...initialFormData,
      fullName: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    });
    if (headshotInputRef.current) headshotInputRef.current.value = "";
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!captchaToken) {
        showStatus("info", "Please verify you're not a robot!");
        return;
      }

      const errFullName = isNameInvalid(formData.fullName);
      if (errFullName) {
        showStatus("error", "Invalid Full Name!");
        return;
      }

      const errEmail = isEmailInvalid(formData.email);
      if (errEmail) {
        showStatus("error", errEmail);
        return;
      }

      const errPhoneNumber = isPhoneNumberInvalid(formData.country, formData.phone);
      if (errPhoneNumber) {
        showStatus("error", errPhoneNumber);
        return;
      }

      const wordCount = formData.message.trim().split(/\s+/).filter(Boolean).length;
      if (wordCount < 10) {
        showStatus("info", "Please enter at least 10 words of feedback.");
        return;
      }

      showStatus("info", "Thank you for your feedback!");
      handleClearForm();
    } catch (err) {
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 text-sm rounded-2xl p-6 md:p-8 lg:p-16 border-2 border-border shadow-md">
      {/* 1. Reviewer Information */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Reviewer Information
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="fullName" className="font-medium">
              Full Name <span className="text-failure">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Madan Tamang"
              required
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">
              Email <span className="text-failure">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="madan@sriyog.com"
              required
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="organization" className="font-medium">
              Organization
            </label>
            <input
              id="organization"
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              placeholder="SRIYOG"
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="designation" className="font-medium">
              Designation
            </label>
            <input
              id="designation"
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Manager"
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="country" className="font-medium">
              Country <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                id="country"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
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
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder={formData.country}
              required
              className={inputStyles}
            />
          </div>
        </div>
      </fieldset>

      {/* 2. Your Feedback */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Your Feedback
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="service" className="font-medium">
              Service <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Website Development">Website Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
                <option value="Social Media Marketing">Social Media Marketing</option>
                <option value="SEO & Digital Marketing">SEO & Digital Marketing</option>
                <option value="IT Consultation">IT Consultation</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="headshot" className="font-medium">
              Headshot <span className="text-failure">*</span>
            </label>
            <input
              ref={headshotInputRef}
              id="headshot"
              type="file"
              name="headshot"
              accept="image/*"
              onChange={(e) => setFormData((prev) => ({ ...prev, headshot: e.target.files?.[0] || null }))}
              required
              className={inputStyles}
            />
          </div>
          <div className="flex flex-col gap-1 md:col-span-2">
            <label htmlFor="message" className="font-medium">
              Feedback <span className="text-failure">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your feedback here (at least 10 words)..."
              rows={5}
              required
              className={inputStyles}
            />
          </div>
        </div>
      </fieldset>

      <FormFooter
        disabled={loading || !captchaToken}
        handleClearForm={handleClearForm}
        setCaptchaToken={setCaptchaToken}
      />
    </form>
  );
};

export default FeedbackForm;
