"use client";

import { useState } from "react";
import useStatus from "@/context/Status";
import useAuth from "@/context/Auth";
import Image from "next/image";
import Link from "next/link";

const initialFormData = {
  rating: 5,
  comment: ""
};

interface ReviewFormProps {
  className: string;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ className }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(initialFormData);

  const { showStatus } = useStatus();
  const { user } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleClearForm = () => setFormData(initialFormData);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!formData.comment) {
        showStatus("info", "Please enter at least a word of comment.");
        return;
      }

      showStatus("info", "Your review was posted.");
      handleClearForm();
    } catch (err) {
      showStatus("error", "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  const inputStyles = "w-full px-4 py-2 border border-border rounded outline-none focus:ring-1 focus:ring-secondary";

  return (
    <div className={className}>
      {user ? (
        <>
          <form
            onSubmit={handleSubmit}
            className="text-sm rounded-2xl p-6 md:p-8 lg:p-16 border-2 border-border shadow-md space-y-6">
            <h3 className="font-bold text-lg">Leave a Review</h3>
            <div className="flex flex-col gap-1">
              <label htmlFor="rating" className="font-medium">
                Rating <span className="text-failure">*</span>
              </label>
              <div className="flex flex-col md:flex-row md:items-center gap-1 text-muted-foreground">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setFormData((prev) => ({ ...prev, rating: star }))}
                      onMouseEnter={() => setFormData((prev) => ({ ...prev, rating: star }))}
                      className="transition-transform hover:scale-110">
                      <div className={`w-6 h-6 ${formData.rating >= star ? "text-amber-500" : ""}`}>★</div>
                    </button>
                  ))}
                </div>
                <p className="text-xs md:text-sm border-border border-t md:border-t-0 md:border-l-2 pt-2 md:pt-0 md:pl-2">
                  Drag or click on the stars.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <label htmlFor="comment" className="font-medium">
                Review <span className="text-failure">*</span>
              </label>
              <textarea
                id="comment"
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                placeholder="Write your review here..."
                rows={3}
                required
                className={inputStyles}
              />
            </div>
            <div className="flex items-center justify-between gap-4 pt-4 mt-4 border-t border-border">
              <button
                type="button"
                onClick={handleClearForm}
                className="inline-flex items-center gap-2 font-medium text-foreground transition-colors cursor-pointer hover:text-failure">
                <Image width={32} height={32} src="/icons/sync.svg" alt="clear" className="w-4 h-4" />
                Clear
              </button>
              <button
                type="submit"
                disabled={loading || !formData.comment.trim()}
                className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-lg cursor-pointer transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
                Post Review
              </button>
            </div>
            <footer className="text-xs text-muted-foreground text-center mt-4">
              Please do not submit passwords or sensitive information through this form.
            </footer>
          </form>
        </>
      ) : (
        <div className="text-center space-y-8 md:space-y-12 px-4 py-12 rounded-2xl border border-dashed border-border">
          <p className="md:text-lg font-medium">Please login to leave a review.</p>
          <Link
            href="/login"
            className="w-full px-5 py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors hover:bg-secondary hover:text-secondary-foreground">
            Login
          </Link>
        </div>
      )}
    </div>
  );
};

export default ReviewForm;
