import type { Metadata } from 'next';
import SignUpForm from '../components/SignUpForm';


export const metadata: Metadata = {
  title: 'অ্যাকাউন্ট তৈরি করুন',
  description: 'বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।',
};

const SignUpPage = () => {
  return (
    <main className="min-h-screen bg-white flex flex-col items-center  px-4 py-10">
      <SignUpForm />
    </main>
  );
};

export default SignUpPage;
