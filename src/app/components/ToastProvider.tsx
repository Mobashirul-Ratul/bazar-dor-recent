// src/app/components/ToastProvider.tsx
'use client';

import { Toaster } from 'react-hot-toast';

const ToastProvider = () => (
  <Toaster
    position="top-center"
    toastOptions={{
      duration: 3500,
      style: { fontSize: '14px' },
      success: { iconTheme: { primary: '#16a34a', secondary: '#fff' } },
      error: { iconTheme: { primary: '#dc2626', secondary: '#fff' } },
    }}
  />
);

export default ToastProvider;
