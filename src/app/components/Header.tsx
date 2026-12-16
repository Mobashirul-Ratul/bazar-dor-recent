// components/Header.tsx
import Image from 'next/image';
import Link from 'next/link';

import BanglaDate from './Date';
import AuthButtons from './AuthButtons';


const Header = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Left: logo + title + date */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="বাজার দর লোগো"
            width={44}
            height={44}
           
          />
          <div className="leading-tight">
            <h1 className="text-lg font-bold text-gray-900">বাজার দর</h1>
            <BanglaDate className="text-xs text-gray-500" />
          </div>
        </Link>

        {/* Right: auth buttons */}
      <AuthButtons/>
        
      </div>
    </header>
  );
};

export default Header;
