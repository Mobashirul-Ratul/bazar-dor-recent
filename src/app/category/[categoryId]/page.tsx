// app/category/[categoryId]/page.tsx
import React, { Suspense } from 'react';
import CategoryProducts from '@/app/components/CategoryProducts';
import { toBn } from '@/lib/bn';
import { Alldata } from '@/types/data';
import CategorySkeleton from '@/app/components/CategorySkeleton';
import { notFound } from 'next/navigation';


async function getProductsByCategory(categoryId: string): Promise<Alldata[]> {
  'use cache';

  const res = await fetch(
    `https://openapi.programming-hero.com/api/bazardor/products?category=${categoryId}`,
  );
  if (!res.ok) return [];
  return res.json();
}

const Products = async ({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) => {
  const { categoryId } = await params;
  const data = await getProductsByCategory(categoryId);

    if (data.length === 0) notFound();

  const { categoryIcon, categoryNameBn } = data[0];

  return (
    <>
      {/* Header card */}
      <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-5">
        <span className="text-5xl">{categoryIcon}</span>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{categoryNameBn}</h1>
          <p className="text-sm text-gray-500">
            {toBn(data.length)}টি পণ্যের আজকের দাম ও পরিবর্তন
          </p>
        </div>
      </div>

      <CategoryProducts items={data} />
    </>
  );
};

const Page = ({ params }: { params: Promise<{ categoryId: string }> }) => {
  return (
    <main className="mx-auto max-w-7xl px-4 py-6 pb-16">
      <Suspense fallback={<CategorySkeleton />}>
        <Products params={params} />
      </Suspense>
    </main>
  );
};

export default Page;
