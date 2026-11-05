"use client";

import { isEmailInvalid, isNameInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { useState } from "react";
import useStatus from "@/context/Status";
import Image from "next/image";
import Link from "next/link";

const ProfessionalRegister = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    workType: "Electical",
    certificate: null as File | null
  });
  const { showStatus } = useStatus();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const errName = isNameInvalid(formData.fullName);
    if (errName) {
      showStatus("error", errName);
      return;
    }

    const errEmail = isEmailInvalid(formData.email);
    if (errEmail) {
      showStatus("error", errEmail);
      return;
    }

    const errPhoneNumber = isPhoneNumberInvalid("Nepal (+977)", formData.phone);
    if (errPhoneNumber) {
      showStatus("error", errPhoneNumber);
      return;
    }

    setLoading(true);
    try {
      showStatus("info", "Coming Soon!");
    } catch (err) {
      console.error("Error submitting form:", err);
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <h3 className="text-xl md:text-3xl font-bold text-center">Register as Provider</h3>
      <form onSubmit={handleSubmit} className="flex flex-col justify-between gap-4 w-full text-sm">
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
          <label htmlFor="phone" className="font-medium">
            Phone Number <span className="text-failure">*</span>
          </label>
          <input
            type="text"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            className={inputStyles}
            placeholder="98XXXXXXXX"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="workType" className="font-medium">
            Work Type <span className="text-failure">*</span>
          </label>
          <div className="relative">
            <select
              name="workType"
              value={formData.workType}
              onChange={handleChange}
              required
              className={`${inputStyles} appearance-none pr-8`}>
              <option value="Electrical">Electrical</option>
              <option value="Electronics">Electronics</option>
              <option value="Computer">Computer</option>
              <option value="Furniture">Furniture</option>
              <option value="Pumbing">Pumbing</option>
              <option value="Others">Others? Specify Below.</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="certificate" className="font-medium">
            Certificate <span className="text-failure">*</span>
          </label>
          <input
            type="file"
            name="certificate"
            onChange={(e) => setFormData({ ...formData, certificate: e.target.files ? e.target.files[0] : null })}
            required
            className={inputStyles}
          />
        </div>

        <div className="flex flex-col gap-2 items-center my-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Apply for Work
          </button>
          <Link href="/login?role=provider" className="text-xs text-muted-foreground hover:text-primary">
            Already have an account? Login here.
          </Link>
        </div>
      </form>
      <Link href="/register" className="text-sm hover:text-primary">
        Register as a consumer instead?
      </Link>
    </>
  );
};

export default ProfessionalRegister;
