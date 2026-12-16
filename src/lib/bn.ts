// lib/bn.ts
const bnDigits = '০১২৩৪৫৬৭৮৯';

export const digitsToBn = (s: string) =>
  s.replace(/\d/g, d => bnDigits[Number(d)]);

export const toBn = (n: number, digits = 2) =>
  new Intl.NumberFormat('bn-BD', { maximumFractionDigits: digits }).format(n);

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

export const toBnUnit = (unit: string) =>
  digitsToBn(
    unit.trim().replace(/[a-z]+/gi, w => unitBn[w.toLowerCase()] ?? w),
  );
