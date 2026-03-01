export default function Input({ label, type = 'text', placeholder, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          className="text-sm font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full px-4 py-2.5 rounded-xl text-sm input-focus"
        style={{
          backgroundColor: 'var(--color-input-bg)',
          border: '1px solid var(--color-border)',
          color: 'var(--color-text)',
        }}
        {...props}
      />
    </div>
  );
}

export function Textarea({ label, placeholder, rows = 4, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label
          className="text-sm font-medium"
          style={{ color: 'var(--color-text)' }}
        >
          {label}
        </label>
      )}
      <textarea
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-2.5 rounded-xl text-sm resize-none input-focus"
        style={{
          backgroundColor: 'var(--color-input-bg)',
          border: '1px solid var(--color-border)',
          color: 'var(--color-text)',
        }}
        {...props}
      />
    </div>
  );
}
