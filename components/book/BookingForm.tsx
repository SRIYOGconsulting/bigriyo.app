"use client";

import { isNameInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import useStatus from "@/context/Status";
import { serviceList } from "@/data";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import FormFooter from "@/components/ui/FormFooter";

const initialFormData = {
  fullName: "",
  services: [] as string[],
  budget: "",
  city: "Kathmandu",
  nearestLandmark: "",
  phone: "",
  email: "",
  propertyType: "",
  selectDate: "",
  timeSlot: "",
  referralSource: "Google Search",
  referralPhone: "",
  message: ""
};

const BookForm = () => {
  const [loading, setLoading] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(serviceList[0]?.slug || "");
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();
  const searchParams = useSearchParams();
  const repairParam = searchParams.get("repair");

  useEffect(() => {
    if (!repairParam) return;

    for (const category of serviceList) {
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

  const handleServiceToggle = (serviceName: string) =>
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceName)
        ? prev.services.filter((s) => s !== serviceName)
        : [...prev.services, serviceName]
    }));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  const handleClearForm = () => setFormData(initialFormData);

  const handleSubmit = (e: React.SubmitEvent) => {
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

      showStatus("info", "Coming Soon!");
      handleClearForm();
    } catch (err) {
      console.error("Error submitting form:", err);
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const currentCategoryData = serviceList.find((cat) => cat.slug === activeCategory);
  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm rounded-2xl p-6 md:p-8 lg:p-16 border-2 border-border shadow-md">
      {/* Full Name */}
      <div className="flex flex-col gap-1 md:col-span-2">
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

      {/* Dynamic Categorized Services Selection */}
      <div className="flex flex-col gap-1 md:col-span-2">
        <label className="font-medium">
          Select Services <span className="text-failure">*</span>
        </label>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-border pb-2">
          {serviceList.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setActiveCategory(category.slug)}
              className={`text-xs md:text-sm font-medium px-2 py-1 rounded-sm transition-colors ${
                activeCategory === category.slug
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "bg-muted text-muted-foreground hover:bg-primary/50"
              }`}>
              <span className="hidden md:block">{category.name}</span>
              <span className="md:hidden">{category.name.replace(/\s+\S+$/, "")}</span>
            </button>
          ))}
        </div>

        <p className="text-xs text-muted-foreground my-2">
          Filter services by category above. You may select multiple services below.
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
                  isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/50"
                }`}>
                {isSelected ? "✓" : "+"}
                <span className="hidden md:block">{service.name}</span>
                <span className="md:hidden">{service.name.replace(/\s+\S+$/, "")}</span>
              </button>
            );
          })}
        </div>

        {/* Summary of Selected Items */}
        {formData.services.length > 0 && (
          <div className="mt-2">
            <p className="text-xs text-muted-foreground mb-2 font-medium">Selected services:</p>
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

      {/* Budget in NPR */}
      <div className="flex flex-col gap-1">
        <label htmlFor="budget" className="font-medium">
          Budget in NPR <span className="text-failure">*</span>
        </label>
        <div className="relative">
          <select
            name="budget"
            required
            value={formData.budget}
            onChange={handleChange}
            className={`${inputStyles} appearance-none pr-8`}>
            <option value="NPR 1,000 - 5,000">NPR 1,000 - 5,000</option>
            <option value="NPR 5,000 - 15,000">NPR 5,000 - 15,000</option>
            <option value="NPR 15,000 - 30,000">NPR 15,000 - 30,000</option>
            <option value="NPR 30,000+">NPR 30,000+</option>
          </select>
          <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* City */}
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
          </select>
          <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Nearest Landmark */}
      <div className="flex flex-col gap-1">
        <label htmlFor="nearestLandmark" className="font-medium">
          Nearest Landmark
        </label>
        <input
          type="text"
          name="nearestLandmark"
          value={formData.nearestLandmark}
          onChange={handleChange}
          className={inputStyles}
          placeholder="Near Bhatbhateni Supermarket"
        />
      </div>

      {/* Phone */}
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
          placeholder="98XXXXXXXX"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="font-medium">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={inputStyles}
          placeholder="madan@sriyog.com"
        />
      </div>

      {/* Property Type */}
      <div className="flex flex-col gap-1">
        <label htmlFor="propertyType" className="font-medium">
          Property Type
        </label>
        <div className="relative">
          <select
            name="propertyType"
            value={formData.propertyType}
            onChange={handleChange}
            className={`${inputStyles} appearance-none pr-8`}>
            <option value="">Select Property Type</option>
            <option value="Residential Home">Residential Home</option>
            <option value="Apartment / Balcony">Apartment / Balcony</option>
            <option value="Commercial Office">Commercial Office</option>
            <option value="Restaurant / Hotel">Restaurant / Hotel</option>
          </select>
          <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Select Date */}
      <div className="flex flex-col gap-1">
        <label htmlFor="selectDate" className="font-medium">
          Select Date <span className="text-failure">*</span>
        </label>
        <input
          type="date"
          name="selectDate"
          required
          value={formData.selectDate}
          onChange={handleChange}
          className={inputStyles}
        />
      </div>

      {/* Time Slot Selection */}
      <div className="flex flex-col gap-1">
        <label htmlFor="timeSlot" className="font-medium">
          Time Slot Selection
        </label>
        <div className="relative">
          <select
            name="timeSlot"
            value={formData.timeSlot}
            onChange={handleChange}
            className={`${inputStyles} appearance-none pr-8`}>
            <option value="">Select Time Slot</option>
            <option value="Morning (08:00 AM - 11:00 AM)">Morning (08:00 AM - 11:00 AM)</option>
            <option value="Afternoon (12:00 PM - 03:00 PM)">Afternoon (12:00 PM - 03:00 PM)</option>
            <option value="Evening (03:00 PM - 06:00 PM)">Evening (03:00 PM - 06:00 PM)</option>
          </select>
          <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Referral Source */}
      <div className="flex flex-col gap-1">
        <label htmlFor="referralSource" className="font-medium">
          How did you know about us?
        </label>
        <div className="relative">
          <select
            name="referralSource"
            required
            value={formData.referralSource}
            onChange={handleChange}
            className={`${inputStyles} appearance-none pr-8`}>
            <option value="Google Search">Google Search</option>
            <option value="Social Media (Facebook/Instagram)">Social Media (Facebook/Instagram)</option>
            <option value="Friend/Family Referral">Friend/Family Referral</option>
            <option value="Other">Other</option>
          </select>
          <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
            <Image width={24} height={24} src="/icons/dropdown.svg" alt="dropdown" />
          </span>
        </div>
      </div>

      {/* Referral Phone */}
      <div className="flex flex-col gap-1">
        <label htmlFor="referralPhone" className="font-medium">
          Referral Phone number
        </label>
        <input
          type="text"
          name="referralPhone"
          value={formData.referralPhone}
          onChange={handleChange}
          className={inputStyles}
          placeholder="Optional"
        />
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1 md:col-span-2">
        <label htmlFor="message" className="font-medium">
          Message
        </label>
        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          className={inputStyles}
          placeholder="Add any specific requirements or notes..."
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

export default BookForm;
