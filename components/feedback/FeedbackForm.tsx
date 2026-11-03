"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import useStatus from "@/context/Status";
import { countries, ENV } from "@/constants";
import Image from "next/image";

const initialFormData = {
  fullname: "",
  organization: "",
  designation: "",
  phone: "",
  email: "",
  country: "Nepal (+977)",
  headshot: null as File | null,
  service: "Website Development",
  message: ""
};

const FeedbackForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);

  const { showStatus } = useStatus();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleClearForm = () => setFormData(initialFormData);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!captchaToken) {
        showStatus("info", "Please verify you're not a robot!");
        return;
      }

      const errFirstName = isNameInvalid(formData.fullname);
      if (errFirstName) {
        showStatus("error", "Invalid First Name!");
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

      if (formData.message.trim().length < 1) {
        showStatus("info", "Please enter your feedback.");
        return;
      }

      showStatus("info", "Thank you for your feedback!");
      handleClearForm();
    } catch (err) {
      console.error("Error submitting form:", err);
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-2xl p-4 md:p-8 lg:p-16 border-2 border-border shadow-md">
      {/* Full Name */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Full Name <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="firstname"
          value={formData.fullname}
          onChange={handleChange}
          placeholder="Madan"
          required
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Email <span className="text-failure">*</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="madan@sriyog.com"
          required
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      {/* Organization */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Organization <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="organization"
          value={formData.organization}
          onChange={handleChange}
          placeholder="SRIYOG"
          required
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      {/* Designation */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Designation <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="designation"
          value={formData.designation}
          onChange={handleChange}
          placeholder="Manager"
          required
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      {/* Country */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Country <span className="text-failure">*</span>
        </label>
        <div className="relative">
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none w-full appearance-none">
            {countries.map((country, index) => (
              <option key={index} value={country}>
                {country}
              </option>
            ))}
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Phone */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Phone <span className="text-failure">*</span>
        </label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder={formData.country}
          required
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      {/* Headshot */}
      <div className="flex flex-col">
        <label className="mb-2 font-medium">
          Headshot <span className="text-failure">*</span>
        </label>
        <input
          type="file"
          name="headshot"
          onChange={(e) => setFormData({ ...formData, headshot: e.target.files ? e.target.files[0] : null })}
          required
          className="w-full px-4 py-2 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
        />
      </div>

      {/* Service */}
      <div className="flex flex-col">
        <label htmlFor="service" className="mb-2 font-medium">
          Service <span className="text-failure">*</span>
        </label>
        <div className="relative">
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
            className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none w-full appearance-none">
            <option value="Website Development">Website Development</option>
            <option value="Mobile App Development">Mobile App Development</option>
            <option value="Social Media Marketing">Social Media Marketing</option>
            <option value="SEO & Digital Marketing">SEO & Digital Marketing</option>
            <option value="IT Consultation">IT Consultation</option>
          </select>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Feedback Message */}
      <div className="flex flex-col md:col-span-2">
        <label htmlFor="message" className="mb-2 font-medium">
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
          className="px-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-secondary focus:outline-none"
        />
      </div>

      <div className="flex items-center justify-center md:col-span-2 scale-75">
        <ReCAPTCHA
          sitekey={ENV.captcha.key}
          onChange={(token: string | null) => setCaptchaToken(token)}
          size="normal"
          badge="inline"
        />
      </div>

      {/* Submit Button */}
      <div className="md:col-span-2 pt-6 border-t border-border flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={handleClearForm}
          className="inline-flex items-center text-sm font-medium text-foreground hover:text-primary transition-colors">
          <Image width={32} height={32} src="/icons/sync.svg" alt="clear" className="w-4 h-4 mr-2" />
          Clear form
        </button>

        <button
          type="submit"
          disabled={loading || !captchaToken}
          className="px-6 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:bg-muted">
          Submit
        </button>
      </div>
    </form>
  );
};

export default FeedbackForm;
