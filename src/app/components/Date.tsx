// components/BanglaDate.tsx
'use client';

import { useSyncExternalStore } from 'react';

type Props = {
  date?: Date;
  className?: string;
};

const subscribe = () => () => {};

function format(d: Date) {
  const weekday = new Intl.DateTimeFormat('bn-BD', {
    weekday: 'long',
    timeZone: 'Asia/Dhaka',
  }).format(d);

  const rest = new Intl.DateTimeFormat('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Dhaka',
  }).format(d);

  return `${weekday}, ${rest}`;
}

export default function BanglaDate({ date, className }: Props) {
  const text = useSyncExternalStore(
    subscribe,
    () => format(date ?? new Date()), // client
    () => '', // server
  );

  return (
    <time className={className} suppressHydrationWarning>
      {text}
    </time>
  );
}
