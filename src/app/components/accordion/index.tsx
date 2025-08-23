'use client';

import { useState, ReactNode } from 'react';
import { FaChevronDown } from 'react-icons/fa';

interface AccordionProps {
  title: string;
  children: ReactNode;
}

export const Accordion = ({ title, children }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-w-full rounded-xl shadow-2xl border border-text bg-bg overflow-hidden transition-all">
      <button
        className="w-full flex justify-between items-center p-4 font-semibold"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className='text-left'>{title}</span>
        <FaChevronDown
          className={`h-5 w-5 text-gray-500 transform transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {/* Conteúdo */}
      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden px-4 pb-4 text-gray-600">
          {children}
        </div>
      </div>
    </div>
  );
};
