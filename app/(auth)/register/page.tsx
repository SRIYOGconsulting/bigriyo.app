"use client";

import { isEmailInvalid, isNameInvalid, isPasswordInvalid } from "@/utils/validate";
import { useState, useEffect } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";
import { UserRole } from "@/types";
import { useSearchParams } from "next/navigation";

const initialFormData = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: ""
};

const Register = () => {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>("consumer");
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();

  const searchParams = useSearchParams();
  const userRoleParam = searchParams.get("role");

  useEffect(() => {
    if (!userRoleParam || (userRoleParam !== "consumer" && userRoleParam !== "provider")) return;
    setRole(userRoleParam);
  }, [userRoleParam]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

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
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <header className="flex flex-col items-center gap-8 w-full">
        <h3 className="text-xl md:text-3xl font-bold text-center">Register</h3>
        <div className="flex bg-muted rounded-md w-full">
          <button
            type="button"
            onClick={() => setRole("consumer")}
            className={`${role === "consumer" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-md`}>
            Consumer
          </button>
          <button
            type="button"
            onClick={() => setRole("provider")}
            className={`${role === "provider" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-md`}>
            Provider
          </button>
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
            className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
            Register
          </button>
          <Link href={`/login?role=${role}`} className="text-xs text-muted-foreground hover:text-primary">
            Already have an account? Login here.
          </Link>
        </div>
      </form>
    </>
  );
};

export default Register;
