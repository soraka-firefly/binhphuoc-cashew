interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export function BrandLogo({ variant = 'light', size = 'md' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const ringStroke = '#C59B5F';
  const kernelFill = isLight ? '#5C3A21' : '#F9F6F0';
  const leafFill = '#C59B5F';
  const detailStroke = isLight ? '#F9F6F0' : '#5C3A21';
  const iconDimensions = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDimensions} shrink-0`}
        aria-hidden="true"
      >
        {/* Heritage circular seal outer & inner hairlines */}
        <circle cx="20" cy="20" r="18.25" stroke={ringStroke} strokeWidth="1.25" />
        <circle cx="20" cy="20" r="15.25" stroke={ringStroke} strokeOpacity="0.4" strokeWidth="0.75" />

        {/* Stylized cashew orchard botanical leaf emerging from top-left */}
        <path
          d="M11.5 15.8C12.2 10.6 17.4 8.2 22.8 9.2C20.4 13.6 16.3 15.8 11.5 15.8Z"
          fill={leafFill}
        />
        <path
          d="M12.4 15.2C15.4 13.2 18.2 11.5 21.4 9.9"
          stroke={detailStroke}
          strokeWidth="0.9"
          strokeLinecap="round"
        />

        {/* Iconic curved Binh Phuoc cashew kernel silhouette */}
        <path
          d="M25.6 12.6C29.4 14.5 30.8 19.6 28.6 24.4C26.4 29.1 21.3 31.6 16.6 30.2C13.5 29.3 11.7 26.8 12.2 24.1C12.6 21.9 14.7 20.8 16.7 21.6C18.3 22.2 19.4 23.6 21.2 22.8C23.1 21.9 23.4 19.2 22.1 17.5C21.2 16.4 20.9 14.8 21.8 13.5C22.6 12.3 24.2 11.9 25.6 12.6Z"
          fill={kernelFill}
        />

        {/* Subtle inner ridge highlight on cashew kernel */}
        <path
          d="M25.5 16.4C26.9 19.1 26.3 23.2 23.4 25.8C21.4 27.6 18.6 28.2 16.1 27.4"
          stroke={ringStroke}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`font-headline text-headline-sm tracking-tight transition-colors duration-state-change ${
          isLight ? 'text-on-surface group-hover:text-primary' : 'text-on-primary'
        }`}
      >
        BinhPhuoc Cashew
      </span>
    </span>
  );
}
