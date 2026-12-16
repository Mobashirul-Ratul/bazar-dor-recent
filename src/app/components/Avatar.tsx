// src/app/components/Avatar.tsx
import Image from 'next/image';

type Props = {
  name?: string | null;
  image?: string | null;
  className?: string;
};

const Avatar = ({ name, image, className = '' }: Props) => {
  if (image) {
    return (
      <Image
        src={image}
        alt={name ?? 'ব্যবহারকারী'}
        width={96}
        height={96}
        className={`rounded-full object-cover ${className}`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex items-center justify-center bg-green-100 font-bold text-green-800 ${className}`}
    >
      {(name?.trim().charAt(0) || 'U').toUpperCase()}
    </span>
  );
};

export default Avatar;
