interface LivePulseDotProps {
  className?: string;
  size?: 'sm' | 'lg';
}

/**
 * Glowing Action Orange (#F27D16) live availability dot with expanding pulse ring
 * emphasizing 24×07×365 round-the-clock support.
 */
export function LivePulseDot({
  className = '',
  size = 'sm',
}: LivePulseDotProps) {
  const outerSize = size === 'lg' ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5';
  const innerSize = size === 'lg' ? 'h-2.5 w-2.5' : 'h-2 w-2';

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex ${outerSize} items-center justify-center shrink-0 ${className}`}
    >
      <span className="ohs-live-ring absolute inline-flex h-full w-full rounded-full bg-[#F27D16]" />
      <span
        className={`relative inline-flex ${innerSize} rounded-full bg-[#F27D16] shadow-[0_0_10px_rgba(242,125,22,0.85)]`}
      />
    </span>
  );
}
