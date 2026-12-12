const SIZE_CLASSES = {
  sm: 'h-9 w-auto',
  md: 'h-11 sm:h-12 w-auto',
  lg: 'h-28 sm:h-32 w-auto',
};

export function HelloLogo({
  variant = 'default',
  size = 'md',
  className = '',
}) {
  const isDark = variant === 'onDark';

  return (
    <img
      src="/assets/aistudio/Glossy_Ello_Smile_Logo_f6ffc5a9.png"
      alt="elloh"
      className={`select-none object-contain shrink-0 ${
        isDark ? 'drop-shadow-[0_2px_10px_rgba(227,255,66,0.22)]' : ''
      } ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
