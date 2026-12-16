'use client';



import { authClient } from '@/lib/auth-client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import toast from 'react-hot-toast';




// Replace this with your Next.js Server Action or database registration call


export default  function SignUpForm() {
const router = useRouter();


const onSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
  e.preventDefault();
  const formData = new FormData(e.currentTarget);
  const data = Object.fromEntries(formData.entries());


  const toastId = toast.loading('অ্যাকাউন্ট তৈরি হচ্ছে...');

  const { error } = await authClient.signUp.email({
    name: data.name as string,
    email: data.email as string,
    password: data.password as string,
  });



  if (error) {
    toast.error(error.message || 'সাইন আপ করা যায়নি।', { id: toastId });
    return;
  }

    toast.success('অ্যাকাউন্ট তৈরি হয়েছে।', { id: toastId });
    router.push('/');
    router.refresh();
  };

      const googlesignIn = async () => {
          const data = await authClient.signIn.social({
            provider: 'google',
          });
        };

  return (
    <>
      {/* Header Section */}
      <div className="text-center mb-8 max-w-md">
        <h1 className="text-3xl font-bold text-[#1f2937] mb-2">
          অ্যাকাউন্ট তৈরি করুন
        </h1>
        <p className="text-[#6b7280] text-sm sm:text-base">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      {/* Main Card Container */}
      <div className="w-full max-w-[480px] bg-[#f9fbf9] border border-[#dce6dc] rounded-2xl p-6 sm:p-8 shadow-xs">
        <form className="space-y-5" onSubmit={onSubmit}>
          {/* Name Input */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-[#1f2937] mb-2"
            >
              নাম
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="যেমন: রহিম উদ্দিন"
              className="w-full px-3.5 py-2.5 bg-white border border-[#d1d5db] rounded-lg text-sm text-[#1f2937] placeholder-[#4b5563] focus:outline-none focus:ring-2 focus:ring-[#138a44] focus:border-transparent transition"
            />
          </div>

          {/* Email Input */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-[#1f2937] mb-2"
            >
              ইমেইল
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 bg-white border border-[#d1d5db] rounded-lg text-sm text-[#1f2937] placeholder-[#4b5563] focus:outline-none focus:ring-2 focus:ring-[#138a44] focus:border-transparent transition"
            />
          </div>

          {/* Password Input */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-[#1f2937] mb-2"
            >
              পাসওয়ার্ড
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              placeholder="কমপক্ষে ৮ অক্ষর"
              className="w-full px-3.5 py-2.5 bg-white border border-[#d1d5db] rounded-lg text-sm text-[#1f2937] placeholder-[#4b5563] focus:outline-none focus:ring-2 focus:ring-[#138a44] focus:border-transparent transition"
            />
          </div>

          {/* Primary Submit Button */}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold text-sm rounded-lg shadow-md shadow-[#138a44]/20 transition cursor-pointer"
          >
            অ্যাকাউন্ট তৈরি করুন
          </button>
        </form>

        {/* Divider */}
        <div className="relative flex items-center justify-center my-6">
          <div className="border-t border-[#e5e7eb] w-full" />
          <span className="bg-[#f9fbf9] px-3 text-xs text-[#4b5563] whitespace-nowrap">
            অথবা
          </span>
          <div className="border-t border-[#e5e7eb] w-full" />
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Google Button */}
          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-[#d1d5db] rounded-lg py-2  text-xs sm:text-sm font-semibold text-[#1f2937] transition cursor-pointer"
            onClick={googlesignIn}
          >
            <svg
              className="w-4 h-4 shrink-0"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Google দিয়ে চালিয়ে যান</span>
          </button>

          {/* GitHub Button */}
          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-[#d1d5db] rounded-lg py-2.5  text-xs sm:text-sm font-semibold text-[#1f2937] transition cursor-pointer"
          >
            <svg
              className="w-4 h-4 shrink-0 fill-[#1f2937]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span>GitHub দিয়ে চালিয়ে যান</span>
          </button>
        </div>

        {/* Sign In Link */}
        <p className="text-center text-sm text-[#1f2937] mt-6">
          অ্যাকাউন্ট আছে?{' '}
          <Link
            href="/signin"
            className="text-green-600 font-semibold hover:underline"
          >
            সাইন ইন করুন
          </Link>
        </p>
      </div>

      {/* Back to Home Link */}
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-1.5 text-sm text-[#6b7280] hover:text-[#1f2937] transition"
      >
        <span>←</span>
        <span>হোম পেজে ফিরে যান</span>
      </Link>
    </>
  );
}
