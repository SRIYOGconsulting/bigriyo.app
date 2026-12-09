"use client";

import useAuth from "@/context/Auth";
import useStatus from "@/context/Status";
import { isPasswordInvalid } from "@/utils/validate";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Reset = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();
  const { showStatus } = useStatus();
  const { user, loading, changePassword } = useAuth();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const errPassword = isPasswordInvalid(password);
    if (errPassword) {
      showStatus("error", errPassword);
      return;
    }

    if (password !== confirmPassword) {
      showStatus("error", "Passwords do not match!");
      return;
    }

    try {
      const passwordSuccess = await changePassword(password);
      if (passwordSuccess) {
        setPassword("");
        setConfirmPassword("");
        showStatus("success", "Your password was changed.");
        router.push(user ? "/profile" : "/login");
      } else showStatus("error", "Failed to change password!");
    } catch (err) {
      showStatus("error", "Something went wrong!");
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <>
      <div className="space-y-6 text-center">
        <h3 className="text-2xl md:text-3xl font-bold">Change Password</h3>
        <p className="text-sm md:text-lg font-medium text-muted-foreground">
          Enter a new password. Make sure it's strong and hard to guess.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 w-full">
        <div className="flex flex-col gap-1">
          <label htmlFor="password" className="font-medium">
            Password <span className="text-failure">*</span>
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={inputStyles}
            placeholder="- - - - - - - -"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
          Change Password
        </button>
      </form>
    </>
  );
};

export default Reset;
