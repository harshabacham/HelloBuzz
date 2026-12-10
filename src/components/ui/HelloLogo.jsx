const SIZE_CLASSES = {
  sm: 'h-9 w-auto',
  md: 'h-11 sm:h-12 w-auto',
  lg: 'h-24 sm:h-28 w-auto',
};

const DARK_BADGE_PADDING = {
  sm: 'p-1 rounded-xl',
  md: 'p-1.5 rounded-2xl',
  lg: 'p-2.5 rounded-3xl',
};

export function HelloLogo({
  variant = 'default',
  size = 'md',
  className = '',
}) {
  const isDark = variant === 'onDark';

  if (isDark) {
    return (
      <span
        className={`inline-flex items-center justify-center bg-white shadow-xs shrink-0 select-none ${DARK_BADGE_PADDING[size]} ${className}`}
      >
        <img
          src="/assets/aistudio/Glossy_Ello_Smile_Logo_f6ffc5a9.png"
          alt="HELLO"
          className={`object-contain ${SIZE_CLASSES[size]}`}
        />
      </span>
    );
  }

  return (
    <img
      src="/assets/aistudio/Glossy_Ello_Smile_Logo_f6ffc5a9.png"
      alt="HELLO"
      className={`select-none object-contain mix-blend-multiply ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
