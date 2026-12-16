// src/app/components/AuthButtons.tsx
'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { RxChevronDown, RxExit, RxPerson } from 'react-icons/rx';
import { authClient } from '@/lib/auth-client';
import { useSignOut } from '@/lib/useSignOut';
import Avatar from './Avatar';

const AuthButtons = () => {
  const { data: session, isPending } = authClient.useSession();
  const { signOut, signingOut } = useSignOut();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click and on Escape
  useEffect(() => {
    if (!open) return;

    const onMouseDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const user = session?.user;

  // Placeholder with similar size, so the header doesn't jump while loading
  if (isPending) {
    return (
      <div
        className="h-10 w-32 animate-pulse rounded-xl bg-gray-200/80"
        aria-hidden="true"
      />
    );
  }

  // Logged out
  if (!user) {
    return (
      <div className="flex items-center gap-2">
        <Link
          href="/sign-in"
          className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
        >
          সাইন ইন
        </Link>
        <Link
          href="/sign-up"
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-green-700"
        >
          সাইন আপ
        </Link>
      </div>
    );
  }

  const firstName = user.name?.trim() || 'ব্যবহারকারী';

  // Logged in
  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white py-1 pl-1 pr-2.5 transition hover:bg-gray-50"
      >
        <Avatar
          name={user.name}
          image={user.image}
          className="h-8 w-8 rounded-full text-sm"
        />
        <span className="max-w-24 truncate text-sm font-medium text-gray-800">
          {firstName}
        </span>
        <RxChevronDown
          className={`text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-64 rounded-2xl border border-gray-200 bg-white p-4 shadow-xl"
        >
          <p className="truncate font-semibold text-gray-900">{user.name}</p>
          <p className="truncate text-sm text-gray-500">{user.email}</p>

          <div className="mt-3 space-y-1">
            <Link
              href="/profile"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-gray-800 transition hover:bg-gray-100"
            >
              <RxPerson size={18} />
              আমার প্রোফাইল
            </Link>

            <button
              type="button"
              role="menuitem"
              onClick={signOut}
              
              className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-sm text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RxExit size={18} />
              সাইন আউট
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AuthButtons;
