"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { useEffect, useState } from "react";
import useStatus from "@/context/Status";
import { countries } from "@/constants";
import Image from "next/image";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";
import { CountryOption } from "@/types";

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
      className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm rounded-2xl p-6 md:p-8 lg:p-16 border-2 border-border shadow-md">
      {/* Full Name */}
      <div className="flex flex-col gap-1">
        <label htmlFor="fullName" className="font-medium">
          Full Name <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Madan Tamang"
          required
          className={inputStyles}
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="font-medium">
          Email <span className="text-failure">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="madan@sriyog.com"
          required
          className={inputStyles}
        />
      </div>

      {/* Organization */}
      <div className="flex flex-col gap-1">
        <label htmlFor="organization" className="font-medium">
          Organization
        </label>
        <input
          type="text"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          placeholder="SRIYOG"
          className={inputStyles}
        />
      </div>

      {/* Designation */}
      <div className="flex flex-col gap-1">
        <label htmlFor="designation" className="font-medium">
          Designation
        </label>
        <input
          type="text"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
          placeholder="Manager"
          className={inputStyles}
        />
      </div>

      {/* Country */}
      <div className="flex flex-col gap-1">
        <label htmlFor="country" className="font-medium">
          Country <span className="text-failure">*</span>
        </label>
        <div className="relative">
          <select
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

      {/* Phone */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="font-medium">
          Phone <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder={formData.country}
          required
          className={inputStyles}
        />
      </div>

      {/* Headshot */}
      <div className="flex flex-col gap-1">
        <label htmlFor="headshot" className="font-medium">
          Headshot <span className="text-failure">*</span>
        </label>
        <input
          type="file"
          name="headshot"
          onChange={(e) => setFormData((prev) => ({ ...prev, headshot: e.target.files ? e.target.files[0] : null }))}
          required
          className={inputStyles}
        />
      </div>

      {/* Service */}
      <div className="flex flex-col gap-1">
        <label htmlFor="service" className="font-medium">
          Service <span className="text-failure">*</span>
        </label>
        <div className="relative">
          <select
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

      {/* Feedback Message */}
      <div className="flex flex-col gap-1 md:col-span-2">
        <label htmlFor="message" className="font-medium">
          Feedback <span className="text-failure">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your feedback here..."
          rows={5}
          required
          className={inputStyles}
        />
      </div>
      <FormFooter
        className="md:col-span-2"
        disabled={loading || !captchaToken}
        handleClearForm={handleClearForm}
        setCaptchaToken={setCaptchaToken}
      />
    </form>
  );
};

export default FeedbackForm;
