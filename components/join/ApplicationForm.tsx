"use client";

import { getLocalDateOffset, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import useStatus from "@/context/Status";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";
import { openPositions } from "@/data";

const initialFormData = {
  fullName: "",
  position: openPositions[0]?.role || "",
  city: "Kathmandu",
  phone: "",
  email: "",
  experienceYears: "0-1 Years",
  resume: null as File | null,
  academicQualification: "SLC",
  certificate: null as File | null,
  availableFrom: "",
  expectedSalary: "",
  portfolioUrl: "",
  referralSource: "Google Search",
  coverLetter: ""
};

const ApplicationForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({ ...prev, fullName: user.name, email: user.email, phone: user.phone }));
  }, [user]);

  useEffect(() => {
    if (!roleParam) return;
    setFormData((prev) => ({ ...prev, position: roleParam }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.files?.[0] || null }));

  const handleClearForm = () => setFormData(initialFormData);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!formData.position.trim()) {
        showStatus("info", "Please enter or select the position you are applying for.");
        return;
      }

      const errName = isNameInvalid(formData.fullName);
      if (errName) {
        showStatus("error", errName);
        return;
      }

      const errPhoneNumber = isPhoneNumberInvalid("Nepal (+977)", formData.phone);
      if (errPhoneNumber) {
        showStatus("error", errPhoneNumber);
        return;
      }

      if (!formData.resume) {
        showStatus("info", "Please upload your CV / Resume.");
        return;
      }

      showStatus("info", "Coming Soon!");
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
      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Personal Information
        </legend>
        <div className="flex flex-col gap-1">
          <label htmlFor="fullName" className="font-medium">
            Full Name <span className="text-failure">*</span>
          </label>
          <input
            type="text"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            className={inputStyles}
            placeholder="Madan Tamang"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="phone" className="font-medium">
            Phone <span className="text-failure">*</span>
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className={inputStyles}
            placeholder="Nepal (+977)"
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
            value={formData.email}
            onChange={handleChange}
            className={inputStyles}
            placeholder="madan@sriyog.com"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="city" className="font-medium">
            City <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="city"
              required
              value={formData.city}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="Kathmandu">Kathmandu</option>
              <option value="Lalitpur">Lalitpur</option>
              <option value="Bhaktapur">Bhaktapur</option>
              <option value="Pokhara">Pokhara</option>
              <option value="Other">Other</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Role & Qualifications
        </legend>
        <div className="flex flex-col gap-1">
          <label htmlFor="position" className="font-medium">
            Position <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="position"
              value={formData.position}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              {openPositions.map((openPosition) => (
                <option key={openPosition.id} value={openPosition.role}>
                  {openPosition.role}
                </option>
              ))}
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="experienceYears" className="font-medium">
            Experience <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="experienceYears"
              required
              value={formData.experienceYears}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="No Experience">No Experience</option>
              <option value="0-1 Years">0 - 1 Years</option>
              <option value="1-3 Years">1 - 3 Years</option>
              <option value="3-5 Years">3 - 5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="academicQualification" className="font-medium">
            Academic Qualification <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="academicQualification"
              required
              value={formData.academicQualification}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="None">No Academic Qualification</option>
              <option value="SEE">SEE or Similar</option>
              <option value="SLC">SLC or Similar</option>
              <option value="Bachelors">Bachelors or Similar</option>
              <option value="Masters">Bachelors +</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="availableFrom" className="font-medium">
            Available Start Date <span className="text-failure">*</span>
          </label>
          <input
            id="availableFrom"
            type="date"
            name="availableFrom"
            required
            min={getLocalDateOffset(1)}
            value={formData.availableFrom}
            onChange={handleChange}
            className={inputStyles}
          />
        </div>
      </fieldset>
      <fieldset className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Documents & Links
        </legend>
        <div className="flex flex-col gap-1">
          <label htmlFor="certificate" className="font-medium">
            Certificate <span className="text-failure">*</span>
          </label>
          <input
            type="file"
            name="certificate"
            accept=".pdf,.doc,.docx"
            required
            onChange={handleFileChange}
            className={inputStyles}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="resume" className="font-medium">
            Resume / CV <span className="text-failure">*</span>
          </label>
          <input
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            required
            onChange={handleFileChange}
            className={inputStyles}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="expectedSalary" className="font-medium">
            Expected Salary (NPR)
          </label>
          <input
            type="text"
            name="expectedSalary"
            value={formData.expectedSalary}
            onChange={handleChange}
            className={inputStyles}
            placeholder="e.g., 50,000 / month"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="portfolioUrl" className="font-medium">
            Portfolio URL
          </label>
          <input
            type="url"
            name="portfolioUrl"
            value={formData.portfolioUrl}
            onChange={handleChange}
            className={inputStyles}
            placeholder="https://linkedin.com/in/madan"
          />
        </div>
      </fieldset>

      <fieldset className="grid grid-cols-1 gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Additional Information
        </legend>

        <div className="flex flex-col gap-1">
          <label htmlFor="referralSource" className="font-medium">
            Referral Source
          </label>
          <div className="relative">
            <select
              name="referralSource"
              value={formData.referralSource}
              onChange={handleChange}
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="Google Search">Google Search</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Social Media">Social Media</option>
              <option value="Employee Referral">Employee Referral</option>
              <option value="Job Portal">Job Portal</option>
              <option value="Other">Other</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="coverLetter" className="font-medium">
            Cover Letter / Message
          </label>
          <textarea
            name="coverLetter"
            rows={4}
            value={formData.coverLetter}
            onChange={handleChange}
            className={inputStyles}
            placeholder="Briefly tell us about your background and skills."
          />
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

export default ApplicationForm;
