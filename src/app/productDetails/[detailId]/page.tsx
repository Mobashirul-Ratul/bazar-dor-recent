// app/productDetails/[detailId]/page.tsx
import React, { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { cacheLife } from 'next/cache';
import { RxChevronRight, RxTriangleUp, RxTriangleDown } from 'react-icons/rx';
import { toBn, toBnUnit } from '@/lib/bn';
import { Alldata } from '@/types/data';
import DetailSkeleton from '@/app/components/DetailSkeleton';


;

type Params = Promise<{ detailId: string }>;



// 63.5 -> "৬৩.৫০", 62 -> "৬২"
const fmt = (n: number) =>
  new Intl.NumberFormat('bn-BD', {
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n);

// cached data function: takes a plain string, never reads params itself
async function getProduct(detailId: string): Promise<Alldata | null> {
  'use cache';
  cacheLife('hours');

  const res = await fetch(
    `https://openapi.programming-hero.com/api/bazardor/products/${detailId}`,
  );
  if (!res.ok) return null;
  return res.json();
}

// params is awaited here, inside Suspense
const Detail = async ({ params }: { params: Params }) => {
  const { detailId } = await params;
  const data = await getProduct(detailId);

  if (!data) notFound();

  const { dir, pct } = data.change;
  const unit = toBnUnit(data.unit);
  const diff = Math.abs(data.today - data.yesterday);

  const badge =
    dir === 'up'
      ? { style: 'text-red-600', icon: <RxTriangleUp size={20} /> }
      : dir === 'down'
        ? { style: 'text-green-600', icon: <RxTriangleDown size={20} /> }
        : { style: 'text-gray-500', icon: <span className="px-1">—</span> };

  // Summary numbers
  const lowest = Math.min(...data.markets.map((m) => m.min));
  const highest = Math.max(...data.markets.map(m => m.max));

  // Each market's average = midpoint of min and max; table is sorted by it
  const rows = data.markets
    .map(m => ({ ...m, avg: (m.min + m.max) / 2 }))
    .sort((a, b) => a.avg - b.avg);

  const average = Math.round(
    rows.reduce((sum, r) => sum + r.avg, 0) / rows.length,
  );

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="breadcrumb"
        className="flex items-center gap-2 text-sm text-gray-700"
      >
        <Link href="/" className="hover:text-green-700">
          হোম
        </Link>
        <RxChevronRight className="text-gray-400" />
        <Link
          href={`/category/${data.category}`}
          className="hover:text-green-700"
        >
          {data.categoryNameBn}
        </Link>
        <RxChevronRight className="text-gray-400" />
        <span>{data.nameBn}</span>
      </nav>

      {/* Hero card */}
      <section className="mt-6 flex flex-col gap-6 rounded-3xl border border-gray-200 bg-green-50/40 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-4xl">
            {data.image}
          </span>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{data.nameBn}</h1>
            <p className="mt-1 text-sm text-gray-500">
              প্রতি {unit} · {data.categoryNameBn}
            </p>
            <p className="mt-2 text-sm text-gray-800">
              {dir === 'flat' ? (
                <>
                  গতকালের তুলনায় আজ দাম <strong>অপরিবর্তিত</strong>
                </>
              ) : (
                <>
                  গতকালের তুলনায় আজ দাম{' '}
                  <strong>{dir === 'up' ? 'বেড়েছে' : 'কমেছে'}</strong> ·{' '}
                  {toBn(diff)} টাকা
                </>
              )}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-green-50 px-8 py-4 text-center sm:min-w-52">
          <p className="text-sm text-gray-500">আজকের দাম</p>
          <p className="my-1 text-4xl font-bold text-gray-900">
            {toBn(data.today)}
          </p>
          <p className="text-sm text-gray-500">টাকা / {unit}</p>
          <p
            className={`mt-2 inline-flex items-center text-sm font-semibold ${badge.style}`}
          >
            {badge.icon}
            {toBn(Math.abs(pct), 1)}%
          </p>
        </div>
      </section>

      {/* Summary + table card */}
      <section className="mt-6 rounded-3xl border border-gray-200 bg-green-50/40 p-5">
        <h2 className="text-xl font-bold text-gray-900">দামের সারসংক্ষেপ</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white/60 px-5 py-4">
            <p className="text-xs text-gray-600">সর্বনিম্ন দাম</p>
            <p className="mt-1 text-2xl font-bold text-green-700">
              {toBn(lowest)} <span className="text-base font-medium">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-600">সবচেয়ে কম দামের বাজার</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white/60 px-5 py-4">
            <p className="text-xs text-gray-600">সর্বাধিক দাম</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {toBn(highest)}{' '}
              <span className="text-base font-medium">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-600">
              সবচেয়ে বেশি দামের বাজার
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white/60 px-5 py-4">
            <p className="text-xs text-gray-600">গড় দাম</p>
            <p className="mt-1 text-2xl font-bold text-green-700">
              {toBn(average)}{' '}
              <span className="text-base font-medium">টাকা</span>
            </p>
            <p className="mt-1 text-xs text-gray-600">প্রতি {unit}-এর হিসাবে</p>
          </div>
        </div>

        <h2 className="mt-8 text-xl font-bold text-gray-900">
          বাজারভিত্তিক আজকের দাম
        </h2>

        <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white/60">
          <table className="w-full min-w-xl text-sm">
            <thead>
              <tr className="text-gray-500">
                <th className="px-4 py-3 text-left font-medium">বাজার</th>
                <th className="px-4 py-3 text-left font-medium">বিভাগ</th>
                <th className="px-4 py-3 text-right font-medium">সর্বনিম্ন</th>
                <th className="px-4 py-3 text-right font-medium">সর্বাধিক</th>
                <th className="px-4 py-3 text-right font-medium">গড়</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(r => (
                <tr
                  key={r.market}
                  className="border-t border-gray-200 text-gray-800 even:bg-green-50/60"
                >
                  <td className="px-4 py-3">{r.market}</td>
                  <td className="px-4 py-3">{r.division}</td>
                  <td className="px-4 py-3 text-right">{toBn(r.min)} টাকা</td>
                  <td className="px-4 py-3 text-right">{toBn(r.max)} টাকা</td>
                  <td className="px-4 py-3 text-right font-semibold text-gray-900">
                    {fmt(r.avg)} টাকা
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};

// not async, no 'use cache', does not await params
const ProductDetailPage = ({ params }: { params: Params }) => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 pb-16">
      <Suspense fallback={<DetailSkeleton />}>
        <Detail params={params} />
      </Suspense>
    </main>
  );
};

export default ProductDetailPage;
