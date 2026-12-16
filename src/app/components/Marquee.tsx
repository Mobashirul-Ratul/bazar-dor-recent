import { RxTriangleUp, RxTriangleDown } from 'react-icons/rx';
import MarqueeText from 'react-marquee-text';

const bnDigits = '০১২৩৪৫৬৭৮৯';

const digitsToBn = (s: string) => s.replace(/\d/g, d => bnDigits[Number(d)]);

const toBn = (n: number, digits = 2) =>
  new Intl.NumberFormat('bn-BD', {
    maximumFractionDigits: digits,
  }).format(n);

const unitBn: Record<string, string> = {
  kg: 'কেজি',
  gm: 'গ্রাম',
  g: 'গ্রাম',
  litre: 'লিটার',
  liter: 'লিটার',
  ltr: 'লিটার',
  l: 'লিটার',
  ml: 'মিলি',
  piece: 'পিস',
  pieces: 'পিস',
  pcs: 'পিস',
  pc: 'পিস',
  dozen: 'ডজন',
  dz: 'ডজন',
  hali: 'হালি',
  halli: 'হালি',
};

const toBnUnit = (unit: string) =>
  digitsToBn(
    unit.trim().replace(/[a-z]+/gi, w => unitBn[w.toLowerCase()] ?? w),
  );

export interface Alldata {
  id: number;
  categoryIcon: string;
  nameBn: string;
  today: number;
  change: {
    dir: 'up' | 'down';
    pct: number;
  };
  unit: string;
}

const Marquee = async () => {
  'use cache';

  const res = await fetch(
    'https://openapi.programming-hero.com/api/bazardor/products',
  );

  const data: Alldata[] = await res.json();

  return (
    <div className="border-b border-gray-200 bg-gray-50 py-2.5">
      <div className="">
        <MarqueeText duration={15} direction="right">
          {data.map(e => {
            const isUp = e.change.dir === 'up';

            return (
              <div
                key={e.id}
                className="flex items-center gap-2 border-r border-gray-300 px-5 text-sm"
              >
                <span className="text-base">{e.categoryIcon}</span>
                <span className="font-semibold text-gray-900">{e.nameBn}</span>
                <span className="text-gray-600">
                  {toBn(e.today)} টাকা/{toBnUnit(e.unit)}
                </span>
                <span
                  className={`inline-flex items-center font-semibold ${
                    isUp ? 'text-red-500' : 'text-green-600'
                  }`}
                >
                  {isUp ? (
                    <RxTriangleUp size={22} />
                  ) : (
                    <RxTriangleDown size={22} />
                  )}
                  {toBn(Math.abs(e.change.pct), 1)}%
                </span>
              </div>
            );
          })}
        </MarqueeText>
      </div>
    </div>
  );
};

export default Marquee;
