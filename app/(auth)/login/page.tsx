"use client";

import { isEmailInvalid } from "@/utils/validate";
import { useEffect, useState } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";
import { UserRole } from "@/types";
import { useRouter, useSearchParams } from "next/navigation";
import useAuth from "@/context/Auth";

const initialFormData = {
  email: "",
  password: ""
};

const Login = () => {
  const [role, setRole] = useState<UserRole>("consumer");
  const [formData, setFormData] = useState(initialFormData);
  const { showStatus } = useStatus();
  const { user, login, loading } = useAuth();

  const router = useRouter();
  const searchParams = useSearchParams();
  const userRoleParam = searchParams.get("role");

  useEffect(() => {
    if (!userRoleParam || (userRoleParam !== "consumer" && userRoleParam !== "provider")) return;
    setRole(userRoleParam);
  }, [userRoleParam]);

  useEffect(() => {
    if (!loading && user) router.push("/logout");
  }, [user, loading, router]);

  if (user) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (user) return;

    const errEmail = isEmailInvalid(formData.email);
    if (errEmail) {
      showStatus("error", errEmail);
      return;
    }

    try {
      const isLoggedIn = await login(role, formData.email, formData.password);
      if (isLoggedIn) {
        showStatus("success", "Login Successful!");
        router.push("/bigriyo");
      } else showStatus("error", "Login Failed!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <header className="flex flex-col items-center gap-8 w-full">
        <h3 className="text-xl md:text-3xl font-bold">Getting Started</h3>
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
              className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
              Login
            </button>
            <Link href={`/register?role=${role}`} className="text-xs text-muted-foreground hover:text-primary">
              Don't have an account? Register here.
            </Link>
          </div>
        </div>
      </form>
    </>
  );
};

export default Login;
