// src/app/components/Profile.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RxExit } from 'react-icons/rx';
import { authClient } from '@/lib/auth-client';
import { useSignOut } from '@/lib/useSignOut';
import Avatar from './Avatar';
import toast from 'react-hot-toast';

type User = NonNullable<
  ReturnType<typeof authClient.useSession>['data']
>['user'];

// Mounted only when the user exists, so the input can start with their name
const NameForm = ({ user }: { user: User }) => {
  const router = useRouter();
  const [name, setName] = useState(user.name ?? '');
  const [saving, setSaving] = useState(false);


const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
  e.preventDefault();
  const trimmed = name.trim();

  if (!trimmed) {
    toast.error('নাম খালি রাখা যাবে না।');
    return;
  }

  if (trimmed === user.name) {
    toast('নামে কোনো পরিবর্তন নেই।');
    return;
  }

  setSaving(true);
  const toastId = toast.loading('আপডেট হচ্ছে...');

  const { error } = await authClient.updateUser({ name: trimmed });

  setSaving(false);

  if (error) {
    toast.error(error.message || 'আপডেট করা যায়নি।', { id: toastId });
    return;
  }

  toast.success('নাম আপডেট হয়েছে।', { id: toastId });
  router.refresh();
};

  return (
    <form onSubmit={onSubmit} className="mt-5 space-y-4 px-2">
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-sm font-medium text-gray-800"
        >
          নাম
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition focus:border-green-600 focus:ring-2 focus:ring-green-600/20"
        />
      </div>

     

      <button
        type="submit"
        disabled={saving}
        className="w-full rounded-xl bg-green-700 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? 'অপেক্ষা করুন...' : 'আপডেট'}
      </button>
    </form>
  );
};

const ProfileSkeleton = () => (
  <div role="status" aria-label="লোড হচ্ছে">
    <div className="h-8 w-48 animate-pulse rounded-md bg-gray-200/80" />
    <div className="mt-6 h-28 animate-pulse rounded-3xl bg-gray-200/80" />
    <div className="mt-6 h-52 animate-pulse rounded-3xl bg-gray-200/80" />
  </div>
);

const Profile = () => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const { signOut, signingOut } = useSignOut();
  const user = session?.user;

  // Send logged-out visitors to the sign-in page
 useEffect(() => {
   if (isPending || user || signingOut) return;

   toast.error('আগে সাইন ইন করুন।', { id: 'auth-required' });
   router.replace('/sign-in');
 }, [isPending, user, signingOut, router]);

  if (isPending || !user) return <ProfileSkeleton />;

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">আমার প্রোফাইল</h1>
      <p className="mt-1 text-sm text-gray-500">
        আপনার অ্যাকাউন্টের তথ্য এখানে দেখুন।
      </p>

      {/* Identity card */}
      <section className="mt-6 flex items-center justify-between gap-4 rounded-3xl border border-gray-200 bg-green-50/40 p-6">
        <div className="flex min-w-0 items-center gap-5">
          <Avatar
            name={user.name}
            image={user.image}
            className="h-20 w-20 shrink-0 rounded-2xl text-3xl"
          />
          <div className="min-w-0">
            <p className="truncate text-xl font-semibold text-gray-900">
              {user.name}
            </p>
            <p className="truncate text-gray-500">{user.email}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={signOut}
          
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RxExit />
          সাইন আউট
        </button>
      </section>

      {/* Info card */}
      <section className="mt-6 rounded-3xl border border-gray-200 bg-green-50/40 p-6">
        <h2 className="text-lg font-bold text-gray-900">তথ্য</h2>
        <NameForm user={user} />
      </section>
    </>
  );
};

export default Profile;
