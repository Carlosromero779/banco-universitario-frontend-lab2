import './SectionTitle.css';

// En fondos oscuros (ej. Nosotros): <SectionTitle title="Nosotros" variant="light" />
export default function SectionTitle({
  title,
  children,
  subtitle,
  id,
  variant = 'default',
  className = '',
}) {
  const headingContent = title ?? children;
  const rootClassName = [
    'bu-section-title',
    variant === 'light' ? 'bu-section-title--light' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={rootClassName}>
      <h2 id={id} className="bu-section-title__heading">
        {headingContent}
      </h2>
      <span className="bu-section-title__accent" aria-hidden="true" />
      {subtitle && <p className="bu-section-title__subtitle">{subtitle}</p>}
    </div>
  );
}