export default function SectionHeader({ title, subtitle, centered = true, className = '' }) {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-6 md:mb-8 ${className}`}>
      <h2
        className="text-2xl md:text-3xl font-bold mb-2"
        style={{ color: 'var(--color-text)' }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="text-base md:text-lg max-w-2xl mx-auto"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
