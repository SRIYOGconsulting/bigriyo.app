"use client";

import { faqs } from "@/data";
import { useState } from "react";
import Image from "next/image";

const FaqList = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-2">
      {faqs.map((faq) => (
        <button
          key={faq.id}
          onClick={() => setOpenIndex((prev) => (prev === faq.id ? 0 : faq.id))}
          className="cursor-pointer rounded-md border border-border p-4 w-full text-left">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-md font-semibold">{faq.question}</h2>
            {openIndex === faq.id ? (
              <Image width={16} height={16} src="/icons/minus.svg" alt="close" />
            ) : (
              <Image width={16} height={16} src="/icons/plus.svg" alt="expand" />
            )}
          </div>
          <p
            className={`${openIndex === faq.id ? "max-h-100 translate-y-4 mb-4 opacity-100" : "max-h-0 opacity-0"} transition-all duration-300 overflow-hidden`}>
            {faq.answer}
          </p>
        </button>
      ))}
    </div>
  );
};

export default FaqList;
