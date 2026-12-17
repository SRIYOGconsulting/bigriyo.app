"use client";

import { isEmailInvalid, isPhoneNumberInvalid } from "@/utils/validate";
import { useEffect, useState } from "react";
import Link from "next/link";
import useStatus from "@/context/Status";
import { CountryOption, Identity, UserRole } from "@/types";
import { useRouter } from "next/navigation";
import useAuth from "@/context/Auth";
import { countries } from "@/constants";
import Image from "next/image";

const initialFormData = {
  identity: "",
  password: "",
  countryCode: "Nepal (+977)" as CountryOption
};

const Login = () => {
  const [role, setRole] = useState<UserRole>("consumer");
  const [identityType, setIdentityType] = useState<Identity>("email");
  const [formData, setFormData] = useState(initialFormData);
  const [showPassword, setShowPassword] = useState(false);
  const { showStatus } = useStatus();
  const { user, login, loading } = useAuth();

  const router = useRouter();

  useEffect(() => {
    if (!loading && user) router.push("/profile");
  }, [user, loading, router]);

  if (user) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    if (user) return;

    const errIdentity =
      identityType === "email"
        ? isEmailInvalid(formData.identity)
        : isPhoneNumberInvalid(formData.countryCode, formData.identity);

    if (errIdentity) {
      showStatus("error", errIdentity);
      return;
    }

    try {
      const loginSuccess = await login({
        role,
        type: identityType,
        identity: formData.identity,
        password: formData.password
      });
      if (loginSuccess) {
        showStatus("success", "Login Successful!");
        setFormData(initialFormData);
        router.push("/bigriyo");
      } else showStatus("error", "Invalid Credentials. Login Failed!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <header className="flex flex-col items-center gap-4 md:gap-8 w-full">
        <h3 className="text-2xl md:text-3xl font-bold">Welcome Back</h3>
        <div className="flex bg-muted rounded-md w-full">
          <button
            type="button"
            onClick={() => setRole("consumer")}
            className={`${role === "consumer" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-primary-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-md`}>
            Consumer
          </button>
          <button
            type="button"
            onClick={() => setRole("provider")}
            className={`${role === "provider" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-primary-foreground"} flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-md`}>
            Provider
          </button>
        </div>
      </header>
      <form onSubmit={handleSubmit} className="space-y-6 md:space-y-16 w-full text-sm">
        <div className="space-y-4">
          {identityType == "phone" && (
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
          )}

          <div className="space-y-0 md:space-y-1">
            <div className="flex flex-col gap-1">
              <label htmlFor="identity" className="font-medium">
                {identityType === "email" ? "Email" : "Phone Number"} <span className="text-failure">*</span>
              </label>
              <input
                type={identityType === "email" ? "email" : "text"}
                name="identity"
                required
                value={formData.identity}
                onChange={handleChange}
                className={inputStyles}
                placeholder={identityType === "email" ? "madan@sriyog.com" : formData.countryCode}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setIdentityType((prev) => (prev === "email" ? "phone" : "email"));
                setFormData((prev) => ({ ...prev, identity: "" }));
              }}
              className="text-xs text-primary">
              Use {identityType === "email" ? "phone number" : "email address"} instead?
            </button>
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
        </div>
        <div className="space-y-2 md:space-y-4">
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
          <div className="flex flex-col gap-1 md:gap-2 items-center">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
              Login
            </button>
            <Link
              href={`${role === "consumer" ? "/register" : "/join"}`}
              className="text-xs text-muted-foreground hover:text-primary">
              Don't have an account? <strong>Register here.</strong>
            </Link>
          </div>
        </div>
      </form>
    </>
  );
};

export default Login;
