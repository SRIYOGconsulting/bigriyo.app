"use client";

import useStatus from "@/context/Status";
import { isCodeInvalid } from "@/utils/validate";
import { useRouter } from "next/navigation";
import { useState } from "react";

const Verify = () => {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { showStatus } = useStatus();

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    const errCode = isCodeInvalid(code);
    if (errCode) {
      showStatus("error", errCode);
      return;
    }

    setLoading(true);
    try {
      router.push("/reset");
    } catch (err) {
      console.error("Error submitting form:", err);
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="self-start text-sm font-bold cursor-pointer hover:text-primary"
        onClick={() => router.back()}>
        &lt;- Back to Login
      </button>
      <div className="space-y-6">
        <h3 className="text-2xl md:text-3xl font-bold text-center">Verify Code</h3>
        <p className="text-sm md:text-lg font-medium text-muted-foreground">
          Enter the 6-digit verification code sent to your email.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 w-full">
          <div className="flex flex-col gap-1">
            <label htmlFor="code" className="font-medium">
              Code <span className="text-failure">*</span>
            </label>
            <input
              type="password"
              name="code"
              required
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary"
              placeholder="0 0 0 0 0 0"
            />
          </div>

          <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4">
            <button
              type="button"
              className="inline-flex items-center text-sm font-medium text-foreground hover:text-primary transition-colors">
              Resend Code
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-full md:w-auto px-6 py-3 md:py-2 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
              Verify
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Verify;
