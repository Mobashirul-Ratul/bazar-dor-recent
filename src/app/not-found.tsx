// src/app/not-found.tsx
import Link from 'next/link';
import { RxArrowLeft } from 'react-icons/rx';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-12 pb-20">
      <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-14 text-center sm:py-20">
        {/* Soft decorative blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-green-100/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-amber-100/70 blur-3xl"
        />

        <div className="relative">
          {/* Floating produce emojis */}
          <div
            aria-hidden="true"
            className="mb-4 flex items-center justify-center gap-3 text-3xl sm:text-4xl"
          >
            <span className="-rotate-12">🥬</span>
            <span className="rotate-6">🍅</span>
            <span className="-rotate-6">🧅</span>
          </div>

          <p className="bg-linear-to-b from-green-600 to-green-800 bg-clip-text text-7xl font-extrabold text-transparent sm:text-9xl">
            ৪০৪
          </p>

          <h1 className="mt-4 text-2xl font-bold text-gray-900 sm:text-3xl">
            পাতাটি খুঁজে পাওয়া যায়নি
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-600 sm:text-base">
            আপনি যে পাতা বা পণ্যটি খুঁজছেন সেটি হয়তো সরানো হয়েছে, অথবা লিংকটি
            ভুল। চলুন, আজকের বাজারদরে ফিরে যাই।
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
          >
            <RxArrowLeft />
            হোম পেজে ফিরে যান
          </Link>
        </div>
      </section>
    </main>
  );
}
