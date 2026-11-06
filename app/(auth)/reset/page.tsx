"use client";

import useStatus from "@/context/Status";
import { isPasswordInvalid } from "@/utils/validate";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Reset = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { showStatus } = useStatus();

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

    setLoading(true);
    try {
      showStatus("success", "Your password was changed.");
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
      <button
        type="button"
        className="self-start text-sm font-bold cursor-pointer hover:text-primary"
        onClick={() => router.back()}>
        &lt;- Back to Login
      </button>

      <div className="space-y-6">
        <h3 className="text-2xl md:text-3xl font-bold text-center">Change Password</h3>
        <p className="text-sm md:text-lg font-medium text-muted-foreground">
          Enter a new password. Make sure it's strong and hard to guess.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 w-full">
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="font-medium">
              New Password <span className="text-failure">*</span>
            </label>
            <input
              type="password"
              name="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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
      </div>
    </>
  );
};

export default Reset;
