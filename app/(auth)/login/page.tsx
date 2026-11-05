"use client";

import { isEmailInvalid } from "@/utils/validate";
import { useEffect, useState } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";
import { UserRole } from "@/types";
import { useSearchParams } from "next/navigation";

const initialFormData = {
  role: "consumer" as UserRole,
  email: "",
  password: ""
};

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState<UserRole>("consumer");
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();

  const searchParams = useSearchParams();
  const userRoleParam = searchParams.get("role");

  useEffect(() => {
    if (!userRoleParam) return;
    if (userRoleParam === "consumer" || userRoleParam === "provider") setRole(userRoleParam);
  }, [userRoleParam]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    const errEmail = isEmailInvalid(formData.email);
    if (errEmail) {
      showStatus("error", errEmail);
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
      <h3 className="text-xl md:text-3xl font-bold text-center capitalize">Service {role} Login</h3>
      <div className="flex bg-muted rounded-2xl w-full">
        <button
          type="button"
          onClick={() => setRole("consumer")}
          className={`${role === "consumer" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl`}>
          Comsumer
        </button>
        <button
          type="button"
          onClick={() => setRole("provider")}
          className={`${role === "provider" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl`}>
          Provider
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-16 w-full text-sm">
        <div className="space-y-4">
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
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-muted-foreground text-xs md:text-sm px-4">
            <div className="flex items-center gap-1">
              <input type="checkbox" name="rem_me" id="rem_me" />
              <label htmlFor="rem_me" className="hover:text-primary">
                Remember me
              </label>
            </div>
            <Link href="/forgot" className="hover:text-primary cursor-pointer">
              Forgot Password?
            </Link>
          </div>
          <div className="flex flex-col gap-2 items-center">
            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
              Login
            </button>
            <Link href="/register" className="text-xs text-muted-foreground hover:text-primary">
              Don't have an account? Register here.
            </Link>
          </div>
        </div>
      </form>
      <Link href="/register/provider" className="text-sm hover:text-primary">
        Register as a professional?
      </Link>
    </>
  );
};

export default Login;
