"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { countries } from "@/constants";
import { useEffect, useState } from "react";
import useStatus from "@/context/Status";
import Image from "next/image";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";
import { CountryOption } from "@/types";

const initialFormData = {
  fullName: "",
  email: "",
  countryCode: "Nepal (+977)" as CountryOption,
  phone: "",
  topic: "Sales",
  message: ""
};

const ContactForm = () => {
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

      const wordCount = formData.message.trim().split(/\s+/).filter(Boolean).length;
      if (wordCount < 10) {
        showStatus("info", "Please enter at least 10 words of query.");
        return;
      }

      showStatus("success", "Query Sent! Please keep in touch.");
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
      <h3 className="text-xl md:text-2xl font-semibold">Send Us Your Queries</h3>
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
          <p className="text-xs text-muted-foreground mt-2">We'll never share your email with anyone else.</p>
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

        <div className="flex flex-col gap-1">
          <label htmlFor="topic" className="font-medium">
            What do you need help with? <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="topic"
              value={formData.topic}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="Sales">Sales</option>
              <option value="Support">Support</option>
              <option value="Billing">Billing</option>
              <option value="Complain">Complain</option>
              <option value="Training">Training</option>
              <option value="Internship">Internship</option>
              <option value="Certificates">Certificates</option>
              <option value="Meeting">Meeting</option>
              <option value="Others">Others</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="message" className="font-medium">
            Message
          </label>
          <textarea
            name="message"
            placeholder="Message"
            required
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className={inputStyles}
          />
        </div>
        <FormFooter
          disabled={loading || !captchaToken}
          handleClearForm={handleClearForm}
          setCaptchaToken={setCaptchaToken}
        />
      </form>
    </div>
  );
};

export default ContactForm;
