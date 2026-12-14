"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import { useEffect, useRef, useState } from "react";
import useStatus from "@/context/Status";
import { countries } from "@/constants";
import Image from "next/image";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";
import { CountryOption } from "@/types";

const initialFormData = {
  organization: "",
  website: "",
  organizationType: "SME / Enterprise",
  city: "",
  contactPerson: "",
  designation: "",
  email: "",
  country: "Nepal (+977)" as CountryOption,
  phone: "",
  partnershipType: "Referral / Affiliate Partner",
  service: "Website Development",
  expectedTimeline: "Within 1-3 Months",
  application: null as File | null,
  message: ""
};

const PartnershipForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { showStatus } = useStatus();
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      ...prev,
      contactPerson: user.name || "",
      email: user.email || "",
      phone: user.phone || ""
    }));
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.files?.[0] || null }));

  const handleClearForm = () => {
    setFormData(initialFormData);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!captchaToken) {
        showStatus("info", "Please verify you're not a robot!");
        return;
      }

      const errOrgName = isNameInvalid(formData.organization);
      if (errOrgName) {
        showStatus("error", "Invalid Organization Name!");
        return;
      }

      const errContactName = isNameInvalid(formData.contactPerson);
      if (errContactName) {
        showStatus("error", errContactName);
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

      if (!formData.application) {
        showStatus("info", "Please upload your Partnership Proposal or Company Profile.");
        return;
      }

      showStatus("info", "Application sent!");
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
      {/* 1. Organization Profile */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Organization Profile
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="organization" className="font-medium">
              Organization Name <span className="text-failure">*</span>
            </label>
            <input
              id="organization"
              type="text"
              name="organization"
              value={formData.organization}
              onChange={handleChange}
              placeholder="SRIYOG Consulting Pvt. Ltd."
              required
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="organizationType" className="font-medium">
              Organization Type <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                id="organizationType"
                name="organizationType"
                value={formData.organizationType}
                onChange={handleChange}
                required
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Startup">Startup</option>
                <option value="SME / Enterprise">SME / Enterprise</option>
                <option value="Digital / Creative Agency">Digital / Creative Agency</option>
                <option value="NGO / Non-Profit">NGO / Non-Profit</option>
                <option value="Educational Institution">Educational Institution</option>
                <option value="Government / Public Sector">Government / Public Sector</option>
                <option value="Other">Other</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="website" className="font-medium">
              Website URL
            </label>
            <input
              id="website"
              type="url"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://sriyog.com"
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="city" className="font-medium">
              City / Headquarter
            </label>
            <input
              id="city"
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Kathmandu"
              className={inputStyles}
            />
          </div>
        </div>
      </fieldset>

      {/* 2. Primary Contact Person */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Primary Contact Person
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="contactPerson" className="font-medium">
              Full Name <span className="text-failure">*</span>
            </label>
            <input
              id="contactPerson"
              type="text"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={handleChange}
              placeholder="Madan Tamang"
              required
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">
              Work Email <span className="text-failure">*</span>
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
              Phone Number <span className="text-failure">*</span>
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

          <div className="flex flex-col gap-1 md:col-span-2">
            <label htmlFor="designation" className="font-medium">
              Job Title / Designation
            </label>
            <input
              id="designation"
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
              placeholder="Business Development Manager"
              className={inputStyles}
            />
          </div>
        </div>
      </fieldset>

      {/* 3. Partnership & Scope */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Partnership & Scope
        </legend>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="partnershipType" className="font-medium">
              Partnership Model <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                id="partnershipType"
                name="partnershipType"
                value={formData.partnershipType}
                onChange={handleChange}
                required
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Referral / Affiliate Partner">Referral / Affiliate Partner</option>
                <option value="Reseller / White-Label">Reseller / White-Label</option>
                <option value="Technical / Implementation Partner">Technical / Implementation Partner</option>
                <option value="Strategic Alliance">Strategic Alliance</option>
                <option value="Event / Media Sponsorship">Event / Media Sponsorship</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="service" className="font-medium">
              Primary Area of Collaboration <span className="text-failure">*</span>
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

          <div className="flex flex-col gap-1 md:col-span-2">
            <label htmlFor="expectedTimeline" className="font-medium">
              Expected Timeline
            </label>
            <div className="relative">
              <select
                id="expectedTimeline"
                name="expectedTimeline"
                value={formData.expectedTimeline}
                onChange={handleChange}
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Immediate">Immediate</option>
                <option value="Within 1-3 Months">Within 1–3 Months</option>
                <option value="3-6 Months">3–6 Months</option>
                <option value="Just Exploring">Just Exploring</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>
        </div>
      </fieldset>

      {/* 4. Proposal & Supporting Details */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Proposal & Supporting Details
        </legend>
        <div className="grid grid-cols-1 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="application" className="font-medium">
              Proposal / Company Profile <span className="text-failure">*</span>
            </label>
            <input
              ref={fileInputRef}
              id="application"
              type="file"
              name="application"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              required
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="font-medium">
              Overview / Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Briefly describe your organization, goals, and how you envision collaborating with us..."
              rows={5}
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

export default PartnershipForm;
