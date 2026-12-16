// components/NavLinks.tsx
import Link from 'next/link';
import React from 'react';

interface Category {
  id: string;
  slug: string;
  nameBn: string;
  icon: string;
}

const NavLinks = async () => {
  let categories: Category[] = [];

  try {
    const res = await fetch(
      'https://openapi.programming-hero.com/api/bazardor/categories',
      { next: { revalidate: 3600 } },
    );
    if (res.ok) categories = await res.json();
  } catch {
    // fall through with an empty list so the page still renders
  }

  if (categories.length === 0) return null;

  return (
    <nav className="border-b border-gray-200 bg-white">
      <ul className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2">
        {categories.map(c => (
          <li key={c.id} className="shrink-0">
            <Link
              href={`/category/${c.slug}`}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-green-50 hover:text-green-700"
            >
              <span aria-hidden="true">{c.icon}</span>
              {c.nameBn}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default NavLinks;
