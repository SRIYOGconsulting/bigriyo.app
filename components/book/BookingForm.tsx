"use client";

import { getLocalDateOffset, isNameInvalid, isPhoneNumberInvalid } from "@/utils";
import useStatus from "@/context/Status";
import { serviceCategories } from "@/data";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import FormFooter from "@/components/ui/FormFooter";
import useAuth from "@/context/Auth";

const initialFormData = {
  fullName: "",
  services: [] as string[],
  city: "Kathmandu",
  nearestLandmark: "",
  phone: "",
  email: "",
  propertyType: "House",
  selectDate: "",
  referralSource: "Google Search",
  referralPhone: "",
  message: ""
};

const BookForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(serviceCategories[0]?.slug || "");
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const repairParam = searchParams.get("repair");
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

  useEffect(() => {
    if (!repairParam) return;

    for (const category of serviceCategories) {
      const matchedService = category.services.find(
        (service) => service.slug.toLowerCase() === repairParam.toLowerCase()
      );

      if (matchedService) {
        setActiveCategory(category.slug);
        setFormData((prev) => ({
          ...prev,
          services: prev.services.includes(matchedService.name)
            ? prev.services
            : [...prev.services, matchedService.name]
        }));
        break;
      }
    }
  }, [repairParam]);

  const handleServiceToggle = (serviceName: string) => {
    const isAlreadySelected = formData.services.includes(serviceName);

    if (!isAlreadySelected && formData.services.length >= 5) {
      showStatus("info", "You can select up to 5 services per booking.");
      return;
    }

    setFormData((prev) => ({
      ...prev,
      services: isAlreadySelected ? prev.services.filter((s) => s !== serviceName) : [...prev.services, serviceName]
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleClearForm = () =>
    setFormData({
      ...initialFormData,
      fullName: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || ""
    });

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (formData.services.length === 0) {
        showStatus("info", "Please select at least one service.");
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

      if (formData.nearestLandmark.trim().length < 5) {
        showStatus("info", "Please enter a longer description of landmark.");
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

  const currentCategoryData = serviceCategories.find((cat) => cat.slug === activeCategory);
  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-8 text-sm rounded-2xl p-6 md:p-8 lg:p-16 border-2 border-border shadow-md">
      {/* 1. Service Selection */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Service Selection
        </legend>

        <div className="flex flex-col gap-1">
          <label className="font-medium">
            Select Services <span className="text-failure">*</span>
          </label>

          {/* Category Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-border pb-2">
            {serviceCategories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setActiveCategory(category.slug)}
                className={`text-xs md:text-sm font-medium px-2 py-1 rounded-sm transition-colors ${
                  activeCategory === category.slug
                    ? "bg-secondary text-secondary-foreground font-semibold"
                    : "bg-muted text-muted-foreground hover:bg-primary/50"
                }`}>
                <span className="hidden md:block">{category.name}</span>
                <span className="md:hidden">{category.name.replace(/\s+\S+$/, "")}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground my-2">
            Filter services by category above. You may select up to 5 services below.
          </p>

          {/* Service Pills for Selected Category */}
          <div className="flex flex-wrap items-center gap-2">
            {currentCategoryData?.services.map((service) => {
              const isSelected = formData.services.includes(service.name);
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => handleServiceToggle(service.name)}
                  className={`flex gap-1 items-center text-xs font-medium px-2 py-1 rounded-full transition-colors ${
                    isSelected ? "hidden" : "bg-muted text-foreground hover:bg-primary/50"
                  }`}>
                  +<span className="hidden md:block">{service.name}</span>
                  <span className="md:hidden">{service.name.replace(/\s+\S+$/, "")}</span>
                </button>
              );
            })}
          </div>

          {/* Summary of Selected Items */}
          {formData.services.length > 0 && (
            <div className="mt-2">
              <p className="text-xs text-muted-foreground mb-2 font-medium">
                Selected services ({formData.services.length}/5):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {formData.services.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleServiceToggle(item)}
                    className="group inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-muted text-foreground border border-border">
                    {item}
                    <span className="group-hover:text-failure group-hover:font-semibold">×</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </fieldset>

      {/* 2. Schedule & Location */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Schedule & Location
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="selectDate" className="font-medium">
              Preferred Date <span className="text-failure">*</span>
            </label>
            <input
              id="selectDate"
              type="date"
              name="selectDate"
              required
              value={formData.selectDate}
              min={getLocalDateOffset(1)}
              onChange={handleChange}
              className={inputStyles}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="propertyType" className="font-medium">
              Property Type
            </label>
            <div className="relative">
              <select
                id="propertyType"
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="House">House</option>
                <option value="Apartment">Apartment</option>
                <option value="Office">Office</option>
                <option value="Hotel">Hotel</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="city" className="font-medium">
              City <span className="text-failure">*</span>
            </label>
            <div className="relative">
              <select
                id="city"
                name="city"
                required
                value={formData.city}
                onChange={handleChange}
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Kathmandu">Kathmandu</option>
                <option value="Lalitpur">Lalitpur</option>
                <option value="Bhaktapur">Bhaktapur</option>
                <option value="Pokhara">Pokhara</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="nearestLandmark" className="font-medium">
              Nearest Landmark <span className="text-failure">*</span>
            </label>
            <input
              id="nearestLandmark"
              type="text"
              name="nearestLandmark"
              required
              value={formData.nearestLandmark}
              onChange={handleChange}
              className={inputStyles}
              placeholder="Near Bhatbhateni Supermarket"
            />
          </div>
        </div>
      </fieldset>

      {/* 3. Contact Information */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Contact Information
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1 md:col-span-2">
            <label htmlFor="fullName" className="font-medium">
              Full Name <span className="text-failure">*</span>
            </label>
            <input
              id="fullName"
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
              id="phone"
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
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={inputStyles}
              placeholder="madan@sriyog.com"
            />
          </div>
        </div>
      </fieldset>

      {/* 4. Additional Details */}
      <fieldset className="flex flex-col gap-4">
        <legend className="text-base md:text-lg font-semibold pb-2 mb-2 border-b border-border w-full">
          Additional Details
        </legend>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="referralSource" className="font-medium">
              How did you know about us?
            </label>
            <div className="relative">
              <select
                id="referralSource"
                name="referralSource"
                value={formData.referralSource}
                onChange={handleChange}
                className={`${inputStyles} appearance-none pr-8`}>
                <option value="Google Search">Google Search</option>
                <option value="Social Media">Social Media</option>
                <option value="Friend Referral">Friend Referral</option>
                <option value="Other">Other</option>
              </select>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="referralPhone" className="font-medium">
              Referral Phone Number
            </label>
            <input
              id="referralPhone"
              type="tel"
              name="referralPhone"
              value={formData.referralPhone}
              onChange={handleChange}
              className={inputStyles}
              placeholder="Optional"
            />
          </div>

          <div className="flex flex-col gap-1 md:col-span-2">
            <label htmlFor="message" className="font-medium">
              Message / Problem Description
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className={inputStyles}
              placeholder="Add any specific requirements or notes..."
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

export default BookForm;
