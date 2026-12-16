// src/lib/useSignOut.ts
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authClient } from '@/lib/auth-client';

export function useSignOut() {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const signOut = async () => {
    setSigningOut(true);
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success('সাইন আউট হয়েছে।');
          router.push('/');
          router.refresh();
        },
        onError: ctx => {
          setSigningOut(false);
          toast.error(ctx.error.message || 'সাইন আউট করা যায়নি।');
        },
      },
    });
  };

  return { signOut, signingOut };
}
