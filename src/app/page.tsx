// app/page.tsx
import React from 'react';
import { RxTriangleUp, RxTriangleDown } from 'react-icons/rx';
import Banner from './components/Banner';
import ProductSection from './components/ProductSection';
import { toBn } from '@/lib/bn';
import { Alldata } from '@/types/data';


const Home = async () => {
  'use cache';

  const res = await fetch(
    'https://openapi.programming-hero.com/api/bazardor/products',
  );
  const data: Alldata[] = await res.json();

  const priceHiked = data.filter(e => e.change.dir === 'up').slice(0,6);
  const priceLessed = data.filter(e => e.change.dir === 'down').slice(0, 6);

  return (
    <div className="pb-16">
      <Banner />

      <ProductSection
        title="আজ দাম বেড়েছে"
        icon={<RxTriangleUp className="text-red-500" size={36} />}
        items={priceHiked}
      />

      <ProductSection
        title="আজ দাম কমেছে"
        icon={<RxTriangleDown className="text-green-600" size={36} />}
        items={priceLessed}
      />

      <ProductSection
        id="all-products"
        title="সব পণ্য"
        subtitle={`মোট ${toBn(data.length)}টি পণ্য দেখানো হচ্ছে`}
        items={data}
      />
    </div>
  );
};

export default Home;
