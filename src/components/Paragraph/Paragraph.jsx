export function Paragraph({ children, className = '' }) {
  return <p className={`paragraph ${className}`.trim()}>{children}</p>;
}
