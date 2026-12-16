// app/components/CategoryProducts.tsx
'use client';

import { useMemo, useState } from 'react';
import { RxChevronDown } from 'react-icons/rx';
import { toBn } from '@/lib/bn';
import ProductCard from './ProductCard';
import { Alldata } from '@/types/data';


type Sort = 'default' | 'priceAsc' | 'priceDesc' | 'risen' | 'fallen';

// up = positive, down = negative, flat = 0
const signedPct = (p: Alldata) =>
  p.change.dir === 'up'
    ? p.change.pct
    : p.change.dir === 'down'
      ? -p.change.pct
      : 0;

const CategoryProducts = ({ items }: { items: Alldata[] }) => {
  const [sort, setSort] = useState<Sort>('default');

  const sorted = useMemo(() => {
    const list = [...items];


    
    switch (sort) {
      case 'priceAsc':
        return list.sort((a, b) => a.today - b.today);
      case 'priceDesc':
        return list.sort((a, b) => b.today - a.today);
      case 'risen':
        return list.sort((a, b) => signedPct(b) - signedPct(a));
      case 'fallen':
        return list.sort((a, b) => signedPct(a) - signedPct(b));
      default:
        return list;
    }
  }, [items, sort]);

  return (
    <>
      {/* Sort bar */}
      <div className="mt-4 flex items-center justify-end gap-3 rounded-3xl border border-gray-200 bg-green-50/40 px-6 py-4">
        <label htmlFor="sort" className="text-sm text-gray-500">
          সাজান
        </label>
        <div className="relative">
          <select
            id="sort"
            value={sort}
            onChange={e => setSort(e.target.value as Sort)}
            className="cursor-pointer appearance-none rounded-lg border border-gray-300 bg-white py-1.5 pl-3 pr-8 text-sm text-gray-800 outline-none focus:border-green-600"
          >
            <option value="default">ডিফল্ট</option>
            <option value="priceAsc">দাম: কম থেকে বেশি</option>
            <option value="priceDesc">দাম: বেশি থেকে কম</option>
            <option value="risen">সবচেয়ে বেশি বেড়েছে</option>
            <option value="fallen">সবচেয়ে বেশি কমেছে</option>
          </select>
          <RxChevronDown className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        মোট {toBn(sorted.length)}টি পণ্য দেখানো হচ্ছে
      </p>

      {/* Grid */}
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </>
  );
};

export default CategoryProducts;
