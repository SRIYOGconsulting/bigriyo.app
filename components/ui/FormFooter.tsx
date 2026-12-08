"use client";

import { ENV } from "@/constants";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";

interface FormFooterProps {
  disabled: boolean;
  className?: string;
  handleClearForm: () => void;
  setCaptchaToken: (token: string | null) => void;
}

const FormFooter: React.FC<FormFooterProps> = ({ disabled, className = "", handleClearForm, setCaptchaToken }) => {
  return (
    <div className={className}>
      <div className="flex items-center justify-center scale-75 dark:invert">
        <ReCAPTCHA sitekey={ENV.captcha.key} onChange={setCaptchaToken} />
      </div>

      <div className="flex items-center justify-between gap-4 pt-4 mt-4 border-t border-border">
        <button
          type="button"
          onClick={handleClearForm}
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-failure cursor-pointer">
          <Image width={32} height={32} src="/icons/sync.svg" alt="clear" className="w-4 h-4" />
          Clear form
        </button>
        <button
          type="submit"
          disabled={disabled}
          className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg cursor-pointer transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
          Submit
        </button>
      </div>

      <footer className="text-xs text-muted-foreground text-center mt-4 lg:mt-12">
        Please do <strong>not</strong> submit passwords or sensitive information through this form.
      </footer>
    </div>
  );
};

export default FormFooter;
