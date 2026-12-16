
export interface Market{
   
  market: string;
  division: string;
  min: number;
  max: number;

}


export interface Alldata {
  id: number;
  category: string;
  categoryIcon: string;
  categoryNameBn: string;
  nameBn: string;
  slug: string;
  image: string;
  unit: string;
  today: number;
  yesterday: number;
  lastWeek: number;
  lastMonth: number;
  change: { dir: 'up' | 'down' | 'flat'; pct: number };
  markets: Market[]; // replace with a real type if you use it
}
