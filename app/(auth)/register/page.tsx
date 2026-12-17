"use client";

import { isEmailInvalid, isNameInvalid, isPasswordInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { useState, useEffect } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";
import { useRouter } from "next/navigation";
import useAuth from "@/context/Auth";
import { CountryOption, UserRole } from "@/types";
import { countries } from "@/constants";
import Image from "next/image";

const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  countryCode: "Nepal (+977)" as CountryOption,
  password: "",
  confirmPassword: ""
};

const Register = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [showPassword, setShowPassword] = useState(false);
  const { showStatus } = useStatus();
  const { user, loading, register } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.push("/profile");
  }, [user, loading, router]);

  if (user) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (user) return;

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

    const errPhone = isPhoneNumberInvalid(formData.countryCode, formData.phone);
    if (errPhone) {
      showStatus("error", errPhone);
      return;
    }

    const errPassword = isPasswordInvalid(formData.password);
    if (errPassword) {
      showStatus("error", errPassword);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showStatus("error", "Passwords do not match!");
      return;
    }

    try {
      const registerSuccess = await register({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: "consumer" as UserRole
      });
      if (registerSuccess) {
        showStatus("success", "Registration Successful!");
        setFormData(initialFormData);
        router.push("/bigriyo");
      } else showStatus("error", "Registration Failed!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <header className="flex flex-col items-center gap-8 w-full">
        <h3 className="text-2xl md:text-3xl font-bold">Getting Started</h3>
        <div className="flex bg-muted rounded-md w-full text-center">
          <button
            type="button"
            className="bg-primary text-primary-foreground flex-1 py-3 text-xs font-black tracking-widest rounded-md">
            Consumer
          </button>
          <Link
            href="/join"
            onClick={() => showStatus("info", "Providers can register by completing the application form.")}
            className="bg-muted text-muted-foreground flex-1 py-3 text-xs font-black tracking-widest rounded-md hover:text-primary-foreground">
            Provider
          </Link>
        </div>
      </header>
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
          <label htmlFor="countryCode" className="font-medium">
            Country <span className="text-failure">*</span>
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
            value={formData.phone}
            onChange={handleChange}
            className={inputStyles}
            placeholder={formData.countryCode}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="font-medium">
            Password <span className="text-failure">*</span>
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              className={`${inputStyles} pr-12`}
              placeholder="- - - - - - - -"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground hover:text-primary">
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="confirmPassword" className="font-medium">
            Confirm Password <span className="text-failure">*</span>
          </label>
          <input
            type="password"
            name="confirmPassword"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className={inputStyles}
            placeholder="- - - - - - - -"
          />
        </div>

        <div className="flex flex-col gap-2 items-center my-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Register
          </button>
          <Link href="/login" className="text-xs text-muted-foreground hover:text-primary">
            Already have an account? <strong>Login here.</strong>
          </Link>
        </div>
      </form>
    </>
  );
};

export default Register;
