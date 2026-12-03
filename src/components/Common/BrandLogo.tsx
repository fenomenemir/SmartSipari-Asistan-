import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'full' | 'iconOnly';
  theme?: 'dark' | 'light';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'full',
  theme = 'light',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const textClasses = {
    sm: { title: 'text-sm font-extrabold', sub: 'text-[10px]' },
    md: { title: 'text-base sm:text-lg font-extrabold', sub: 'text-xs' },
    lg: { title: 'text-lg sm:text-xl font-extrabold', sub: 'text-xs sm:text-sm' },
    xl: { title: 'text-2xl font-black', sub: 'text-sm' },
  };

  const isDark = theme === 'dark';

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Visual Logo Emblem: Instantly recognizable Carpet Roll + Sofa Silhouette + Washing Foam */}
      <div
        className={`${iconSizes[size]} shrink-0 rounded-2xl bg-orange-600 text-white flex items-center justify-center p-1.5 sm:p-2 shadow-md shadow-orange-600/30 relative border border-orange-500/40`}
      >
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Back Sofa / Armchair Outline */}
          <path
            d="M14 26C14 21.5817 17.5817 18 22 18H42C46.4183 18 50 21.5817 50 26V35H14V26Z"
            fill="white"
            fillOpacity="0.25"
          />
          {/* Sofa Armrests */}
          <rect x="10" y="24" width="7" height="12" rx="3.5" fill="white" fillOpacity="0.4" />
          <rect x="47" y="24" width="7" height="12" rx="3.5" fill="white" fillOpacity="0.4" />

          {/* Front: Rolled Clean Carpet (Halı Rulosu) with Fringes */}
          <g>
            {/* Carpet Body Cylinder */}
            <rect
              x="12"
              y="32"
              width="40"
              height="18"
              rx="9"
              fill="white"
              stroke="#EA580C"
              strokeWidth="2"
            />
            {/* Roll Spiral on Left Side */}
            <ellipse cx="21" cy="41" rx="6" ry="7.5" fill="#FED7AA" />
            <ellipse cx="21" cy="41" rx="3.5" ry="4.5" fill="#EA580C" />
            <circle cx="21" cy="41" r="1.5" fill="white" />

            {/* Geometric Carpet Traditional Weave Pattern Lines */}
            <path
              d="M29 35L33 41L29 47M36 35L40 41L36 47M43 35L47 41L43 47"
              stroke="#EA580C"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Carpet Fringes (Halı Saçakları) on Right End */}
            <path
              d="M52 35H55M52 38H56M52 41H57M52 44H56M52 47H55"
              stroke="white"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </g>

          {/* Washing Hygiene Bubbles & Foam (Köpük & Temizlik) */}
          <circle cx="24" cy="14" r="4.5" fill="white" fillOpacity="0.95" />
          <circle cx="23" cy="13" r="1.5" fill="#EA580C" />
          <circle cx="34" cy="11" r="5.5" fill="white" fillOpacity="0.95" />
          <circle cx="33" cy="9.5" r="1.8" fill="#EA580C" />
          <circle cx="43" cy="15" r="3.5" fill="white" fillOpacity="0.9" />

          {/* Sparkle Clean Star */}
          <path
            d="M51 6L52.5 10L56.5 11.5L52.5 13L51 17L49.5 13L45.5 11.5L49.5 10L51 6Z"
            fill="#FEF08A"
          />
        </svg>
      </div>

      {variant === 'full' && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={`${textClasses[size].title} tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              CÖMERTLER
            </span>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full border ${
                isDark
                  ? 'bg-orange-500/20 text-orange-400 border-orange-500/30'
                  : 'bg-orange-100 text-orange-800 border-orange-200'
              }`}
            >
              1998
            </span>
          </div>
          <span
            className={`${textClasses[size].sub} font-semibold ${
              isDark ? 'text-stone-300' : 'text-stone-600'
            }`}
          >
            Halı & Koltuk Yıkama Fabrikası
          </span>
        </div>
      )}
    </div>
  );
};
