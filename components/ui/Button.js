import Link from 'next/link';

const variantClasses = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'btn-ghost',
};

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-lg',
  md: 'px-6 py-2.5 text-sm rounded-xl',
  lg: 'px-8 py-3.5 text-base rounded-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}) {
  const classes = `${variantClasses[variant]} ${sizes[size]} ${className} inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2`;

  if (href) {
    return (
      <Link href={href} className={classes} style={{ outlineColor: 'var(--color-primary)' }} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} style={{ outlineColor: 'var(--color-primary)' }} {...props}>
      {children}
    </button>
  );
}
