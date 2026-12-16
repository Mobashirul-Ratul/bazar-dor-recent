// app/components/ProductCard.tsx
import { RxTriangleUp, RxTriangleDown } from 'react-icons/rx';
import { toBn, toBnUnit } from '@/lib/bn';
import { Alldata } from '@/types/data';
import Link from 'next/link';


const ProductCard = ({ item }: { item: Alldata }) => {
  const { dir, pct } = item.change;

  const badge =
    dir === 'up'
      ? { style: 'bg-red-50 text-red-600', icon: <RxTriangleUp size={18} /> }
      : dir === 'down'
        ? {
            style: 'bg-green-50 text-green-600',
            icon: <RxTriangleDown size={18} />,
          }
        : {
            style: 'bg-gray-100 text-gray-500',
            icon: <span className="px-1">—</span>,
          };

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 transition hover:shadow-md">
      <Link href={`/productDetails/${item.id}`} className="block p-4">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50/60 text-2xl">
            {item.categoryIcon}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-gray-900">
              {item.nameBn}
            </h3>
            <p className="text-xs text-gray-500">প্রতি {toBnUnit(item.unit)}</p>
          </div>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xs text-gray-500">আজকের দাম</p>
            <p className="text-lg font-bold text-gray-900">
              {toBn(item.today)}{' '}
              <span className="text-sm font-medium">টাকা</span>
            </p>
          </div>

          <span
            className={`inline-flex items-center rounded-full py-0.5 pl-1 pr-2.5 text-xs font-semibold ${badge.style}`}
          >
            {badge.icon}
            {toBn(Math.abs(pct), 1)}%
          </span>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
