// app/components/ProductSection.tsx
import { Alldata } from '@/types/data';
import ProductCard from './ProductCard';


type Props = {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  items: Alldata[];
  id?:string
};

const ProductSection = ({ title, subtitle, icon, items,id }: Props) => {
  if (items.length === 0) return null;

  return (
    <section id={id} className="mx-auto mt-10 max-w-7xl  px-4">
      <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
        {icon}
        {title}
      </h2>
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(item => (
          <ProductCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;
