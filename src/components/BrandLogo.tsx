interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  showIcon?: boolean;
}

export function BrandLogo({ variant = 'light', size = 'md', showIcon = true }: BrandLogoProps) {
  const isLight = variant === 'light';
  const inkStroke = isLight ? '#5C3A21' : '#F9F6F0';
  const wordmarkColor = isLight ? 'text-on-surface group-hover:text-primary' : 'text-on-primary';
  const accentColor = isLight ? 'text-primary' : 'text-secondary';
  const washGold = '#C59B5F';
  const iconDimensions = size === 'sm' ? 'w-9 h-9' : 'w-10 h-10';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      {showIcon && (
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${iconDimensions} shrink-0`}
          aria-hidden="true"
        >
        {/* Organic hand-inked orchard twig */}
        <path
          d="M5.5 14.5C12.5 10.2 23.2 8.4 37.5 12.2"
          stroke={inkStroke}
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M19.8 10.1C20.5 11.4 20.8 12.6 20.6 13.9"
          stroke={inkStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Primary obovate cashew leaf (left) */}
        <path
          d="M17.2 10.2C14.8 5.8 8.4 4.4 5.2 7.8C3.2 9.9 4.5 14.8 9.2 16.2C12.8 17.2 15.8 14.2 17.2 10.2Z"
          fill={washGold}
          fillOpacity={isLight ? 0.26 : 0.34}
          stroke={inkStroke}
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.1 10.3C12.6 10.1 9.4 9.5 6.9 8.4"
          stroke={inkStroke}
          strokeWidth="0.95"
          strokeLinecap="round"
        />
        <path
          d="M12.4 10.1C11.4 11.7 10.4 12.9 9.1 13.7"
          stroke={inkStroke}
          strokeWidth="0.85"
          strokeLinecap="round"
        />

        {/* Young tender cashew leaf (right) */}
        <path
          d="M25.6 9.8C28.4 6.2 34.4 5.8 36.8 8.6C38.6 10.8 36.6 14.8 32.2 15.4C28.8 15.8 26.6 13.2 25.6 9.8Z"
          fill={washGold}
          fillOpacity={isLight ? 0.22 : 0.3}
          stroke={inkStroke}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26.8 10.2C29.8 10.4 32.6 10.1 35 9.2"
          stroke={inkStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Ripe cashew apple (pear-shaped fruit hanging from twig) */}
        <path
          d="M20.6 13.8C17.8 14.1 15.8 17.1 14.8 20.6C13.9 23.8 14.9 27.6 18.6 28.4C20.2 28.8 21.8 28.6 23.4 27.9C26.4 26.6 27.1 23.1 25.9 19.6C24.8 16.4 23.1 13.6 20.6 13.8Z"
          fill={washGold}
          fillOpacity={isLight ? 0.36 : 0.42}
          stroke={inkStroke}
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hand-etched ink shading strokes along cashew apple */}
        <path
          d="M22.9 17.2C23.8 19.3 24.2 21.6 23.5 23.9"
          stroke={inkStroke}
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
        <path
          d="M20.8 23.2C21.1 24.5 20.9 25.7 20.3 26.7"
          stroke={inkStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Attached cashew nut hanging below the ripe fruit */}
        <path
          d="M19.8 28.5C18.2 30.2 17.9 33.4 19.8 35.8C21.5 37.9 24.6 38.4 26.2 36.8C27.3 35.7 26.9 33.8 25.4 33.2C24.1 32.7 23.5 31.6 23.7 30.2C23.8 29.3 23.4 28.4 22.6 28.1"
          fill={inkStroke}
          fillOpacity={isLight ? 0.16 : 0.24}
          stroke={inkStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.4 31.4C20.2 33.1 20.9 34.7 22.5 35.5"
          stroke={inkStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeOpacity="0.7"
        />
      </svg>
      )}

      <span className={`font-headline text-headline-sm tracking-tight transition-colors duration-state-change ${wordmarkColor}`}>
        <span className="font-semibold">BP</span>{' '}
        <em className={`italic font-medium ${accentColor}`}>Cashew</em>
      </span>
    </span>
  );
}
