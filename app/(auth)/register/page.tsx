"use client";

import { isEmailInvalid, isNameInvalid, isPasswordInvalid } from "@/utils/validate";
import { useState } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const { showStatus } = useStatus();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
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

    const errPassword = isPasswordInvalid(formData.password);
    if (errPassword) {
      showStatus("error", errPassword);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      showStatus("error", "Passwords do not match!");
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
      <h3 className="text-xl md:text-3xl font-bold text-center">Register as Consumer</h3>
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
          <label htmlFor="password" className="font-medium">
            Password <span className="text-failure">*</span>
          </label>
          <input
            type="password"
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
            className={inputStyles}
            placeholder="- - - - - - - -"
          />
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
            className="w-full px-6 py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Register
          </button>
          <Link href="/login" className="text-xs text-muted-foreground hover:text-primary">
            Already have an account? Login here.
          </Link>
        </div>
      </form>
      <Link href="/register/provider" className="text-sm hover:text-primary">
        Register as a provider instead?
      </Link>
    </>
  );
};

export default Register;
