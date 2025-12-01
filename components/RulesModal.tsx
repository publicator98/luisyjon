'use client';

import { useState, useEffect } from 'react';

export default function RulesModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Close modal on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Open Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 rounded-full border-4 border-black bg-red-600 px-6 py-3 font-black text-white shadow-2xl transition-all hover:scale-110 hover:shadow-3xl"
        style={{
          textShadow: '2px 2px 0px #000000'
        }}
      >
        <span className="flex items-center gap-2">
          <span className="text-xl">📋</span>
          <span className="uppercase tracking-wide">Rules</span>
        </span>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="relative w-full max-w-2xl rounded-lg border-4 border-black bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 rounded-full border-2 border-black bg-red-600 p-2 text-white transition-all hover:scale-110"
              aria-label="Close"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={3}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Header */}
            <div className="border-b-4 border-black bg-gradient-to-r from-blue-400 via-pink-400 to-orange-400 p-6">
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">📋</span>
                <h2
                  className="text-3xl font-black uppercase tracking-tight text-white"
                  style={{
                    textShadow: '2px 2px 0px #000000'
                  }}
                >
                  Rules
                </h2>
                <span className="text-4xl">📋</span>
              </div>
            </div>

            {/* Content */}
            <div className="max-h-[70vh] overflow-y-auto p-6">
              <div className="space-y-4">
                {/* Placeholder for rules - will be filled in later */}
                <div className="rounded-lg border-2 border-gray-200 bg-gray-50 p-4">
                  <p className="text-center text-gray-500 italic">
                  The challenges can be completed individually or together, depending on the task. When you reach ten points, you can make anyone in the group take a drink or a shot. If you fail to complete a challenge or lose, you must take as many shots as the number of points you have.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

