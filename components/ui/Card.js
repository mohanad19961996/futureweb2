export function CardElevated({ children, className = '', ...props }) {
  return (
    <div className={`card-elevated p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardBordered({ children, className = '', ...props }) {
  return (
    <div className={`card-bordered p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}
