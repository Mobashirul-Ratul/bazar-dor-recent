import type { Metadata } from 'next';
import SignInForm from '../components/SignInForm';


export const metadata: Metadata = {
  title: 'সাইন ইন',
  description: 'বিস্তারিত দাম, বাজার তুলনা ও প্রোফাইল দেখতে অ্যাকাউন্টে ঢুকুন।',
};

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center  px-4 py-12">
      <SignInForm />
    </main>
  );
}
