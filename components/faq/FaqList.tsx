"use client";

import { useState } from "react";
import Image from "next/image";
import { FaqItem } from "@/types";

interface FaqListProps {
  faqs: FaqItem[];
}

const FaqList: React.FC<FaqListProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const toggleFaq = (index: number) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      {faqs.map((faq) => (
        <div key={faq.id} className="rounded-md overflow-hidden group border border-border">
          <button onClick={() => toggleFaq(faq.id)} className="w-full flex justify-between items-center p-4 transition">
            <h2 className="text-md font-semibold text-left">{faq.question}</h2>
            <span className="text-2xl font-bold flex-shrink-0 ml-4">
              {openIndex === faq.id ? (
                <Image width={16} height={16} src="/icons/minus.svg" alt="close" />
              ) : (
                <Image width={16} height={16} src="/icons/plus.svg" alt="expand" />
              )}
            </span>
          </button>

          <div
            className={`transition-all duration-300 cursor-pointer ease-in-out ${
              openIndex === faq.id ? "max-h-96 opacity-100 translate-y-0 p-6" : "max-h-0 opacity-0"
            } overflow-hidden`}>
            {faq.answer}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FaqList;
