// components/Banner.tsx
import Link from 'next/link';
import React from 'react';
import BanglaDate from './Date';

const Basket = () => (
  <svg
    viewBox="0 0 240 200"
    className="h-auto w-full"
    role="img"
    aria-label="ফলের ঝুড়ি"
  >
    {/* shadow */}
    <ellipse cx="120" cy="184" rx="110" ry="12" fill="#e5e7eb" />

    {/* stems */}
    <path
      d="M100 56 Q104 40 118 38"
      stroke="#15803d"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />
    <path
      d="M150 44 Q142 30 134 26 M150 44 Q158 30 168 26"
      stroke="#15803d"
      strokeWidth="4"
      fill="none"
      strokeLinecap="round"
    />

    {/* fruits */}
    <circle cx="95" cy="85" r="32" fill="#ef4444" />
    <ellipse cx="88" cy="72" rx="6" ry="9" fill="#fca5a5" />
    <circle cx="150" cy="75" r="32" fill="#22c55e" />
    <ellipse cx="141" cy="62" rx="6" ry="9" fill="#bbf7d0" />
    <circle cx="68" cy="105" r="16" fill="#a855f7" />
    <circle cx="125" cy="100" r="15" fill="#f97316" />
    <circle cx="176" cy="103" r="17" fill="#f59e0b" />

    {/* basket */}
    <path
      d="M46 123 H194 L184 175 Q183 180 176 180 H64 Q57 180 56 175 Z"
      fill="#b45309"
    />
    <rect x="40" y="105" width="160" height="18" fill="#92400e" />
    <g stroke="#78350f" strokeWidth="3" strokeLinecap="round">
      <line x1="72" y1="128" x2="76" y2="172" />
      <line x1="104" y1="128" x2="105" y2="174" />
      <line x1="136" y1="128" x2="136" y2="174" />
      <line x1="168" y1="128" x2="164" y2="172" />
    </g>
  </svg>
);

const Banner = () => {
  return (
    <section className="mx-auto mt-6 max-w-7xl px-4">
      <div className="flex items-center justify-between gap-8 rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-8 md:px-10">
        {/* Left: text */}
        <div className="max-w-2xl">
          <BanglaDate className="inline-block rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800" />

          <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
            আজকের বাজারের দাম এক নজরে
          </h2>

          <p className="mt-4 leading-relaxed text-gray-600">
            চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
            বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
          </p>

          <a
            href="#all-products"
            className="mt-6 inline-block rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-green-800"
          >
            সব পণ্য দেখুন
          </a>
        </div>

        {/* Right: illustration */}
        <div className="hidden w-64 shrink-0 md:block lg:w-72">
          <Basket />
        </div>
      </div>
    </section>
  );
};

export default Banner;
