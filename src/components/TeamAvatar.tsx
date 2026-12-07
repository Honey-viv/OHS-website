import { useState } from 'react';

interface TeamAvatarProps {
  src: string;
  alt: string;
  initials: string;
  imageClassName?: string;
  accentVariant?: 'teal' | 'orange' | 'rose';
  sizeClassName?: string;
  shape?: 'circle' | 'rounded';
}

const ACCENT_STYLES: Record<
  NonNullable<TeamAvatarProps['accentVariant']>,
  {
    bg: string;
    ring: string;
    text: string;
    cornerDot: string;
  }
> = {
  teal: {
    bg: 'bg-[#166880] dark:bg-[#0D5C75]',
    ring: 'border-[#166880]/25 dark:border-[#2C94B0]/40',
    text: 'text-white',
    cornerDot: 'bg-[#F27D16]',
  },
  orange: {
    bg: 'bg-[#0D5C75] dark:bg-[#166880]',
    ring: 'border-[#F27D16]/40 dark:border-[#F27D16]/50',
    text: 'text-white',
    cornerDot: 'bg-[#F27D16]',
  },
  rose: {
    bg: 'bg-[#9E747E] dark:bg-[#7A545E]',
    ring: 'border-[#9E747E]/35 dark:border-[#D6AEB6]/35',
    text: 'text-white',
    cornerDot: 'bg-[#166880]',
  },
};

export function TeamAvatar({
  src,
  alt,
  initials,
  imageClassName = 'object-cover object-center',
  accentVariant = 'teal',
  sizeClassName = 'w-28',
  shape = 'rounded',
}: TeamAvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const styles = ACCENT_STYLES[accentVariant];
  const radiusClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

  return (
    <div
      className={`relative aspect-square ${sizeClassName} ${radiusClass} overflow-hidden border ${styles.ring} bg-[#EEF5F7] dark:bg-[#0F2028] shrink-0`}
    >
      {!imgFailed && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`h-full w-full ${imageClassName} block transition-transform duration-500 ease-out group-hover:scale-105`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className={`h-full w-full ${styles.bg} flex items-center justify-center select-none`}
        >
          <span
            className={`font-display text-2xl sm:text-3xl font-semibold tracking-tight ${styles.text}`}
          >
            {initials}
          </span>
        </div>
      )}
    </div>
  );
}
