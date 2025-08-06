// components/FAQItem.tsx
import { useState } from "react";
import AddIcon from "../assets/icons/add.svg?react";
import MinusIcon from "../assets/icons/minus.svg?react";

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
  isLast?: boolean;
}

export default function FAQItem({ question, answer, index, isLast }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`p-3 rounded border-gray-300 dark:border-gray-600 ${isLast ? 'border-b' : ''}`}>
      <div
        className="flex justify-between items-center cursor-pointer py-6 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200"
        onClick={() => setOpen(!open)}
      >
        <h2 className="font-bold text-lg text-black dark:text-white pr-4">
          Q{index + 1}. {question}
        </h2>
        <div className="flex-shrink-0">
          {open ? (
            <MinusIcon className="w-6 h-6 text-black dark:text-white" />
          ) : (
            <AddIcon className="w-6 h-6 text-black dark:text-white" />
          )}
        </div>
      </div>
      {open && (
        <div className="pb-6">
          <p className="text-black dark:text-white leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
