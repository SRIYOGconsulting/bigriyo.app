"use client";

import { ENV } from "@/constants";
import useTheme from "@/hooks/theme";
import Image from "next/image";
import ReCAPTCHA from "react-google-recaptcha";

interface FormFooterProps {
  disabled: boolean;
  className?: string;
  handleClearForm: () => void;
  setCaptchaToken: (token: string | null) => void;
}

const FormFooter: React.FC<FormFooterProps> = ({ disabled, className = "", handleClearForm, setCaptchaToken }) => {
  const { theme } = useTheme();

  return (
    <div className={className}>
      <div className="flex items-center justify-center scale-75">
        <ReCAPTCHA theme={theme} sitekey={ENV.captcha.key} onChange={setCaptchaToken} />
      </div>

      <div className="flex items-center justify-between gap-4 pt-4 mt-4 border-t border-border">
        <button
          type="button"
          onClick={handleClearForm}
          className="inline-flex items-center gap-2 font-medium text-foreground hover:text-failure transition-colors">
          <Image width={32} height={32} src="/icons/sync.svg" alt="clear" className="w-4 h-4" />
          Clear form
        </button>
        <button
          type="submit"
          disabled={disabled}
          className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground transition-colors">
          Submit
        </button>
      </div>
    </div>
  );
};

export default FormFooter;
