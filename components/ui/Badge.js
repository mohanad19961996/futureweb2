const variants = {
  default: '',
  success: '',
  warn: '',
  primary: '',
};

export default function Badge({ children, variant = 'default', className = '' }) {
  const style =
    variant === 'success'
      ? { backgroundColor: 'color-mix(in srgb, var(--color-success) 15%, transparent)', color: 'var(--color-success)' }
      : variant === 'warn'
      ? { backgroundColor: 'color-mix(in srgb, var(--color-warn) 15%, transparent)', color: 'var(--color-warn)' }
      : variant === 'primary'
      ? { backgroundColor: 'var(--color-primary-light)', color: 'var(--color-primary)' }
      : { backgroundColor: 'var(--color-bg-tertiary)', color: 'var(--color-text-secondary)' };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${className}`}
      style={style}
    >
      {children}
    </span>
  );
}

export function Pill({ children, active, onClick, className = '' }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${className}`}
      style={{
        backgroundColor: active ? 'var(--color-primary)' : 'var(--color-bg-elevated)',
        color: active ? '#ffffff' : 'var(--color-text-secondary)',
        border: '1px solid',
        borderColor: active ? 'var(--color-primary)' : 'var(--color-border)',
        boxShadow: active ? '0 2px 8px color-mix(in srgb, var(--color-primary) 30%, transparent)' : 'var(--shadow-sm)',
      }}
    >
      {children}
    </button>
  );
}
