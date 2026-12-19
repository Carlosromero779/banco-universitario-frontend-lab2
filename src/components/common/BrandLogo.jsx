import logoPrimary from '../../assets/images/brand/logo-primary.svg';
import logoWhite from '../../assets/images/brand/logo-white.svg';
import logoIcon from '../../assets/images/brand/logo-icon.svg';

const LOGO_VARIANTS = {
  primary: {
    src: logoPrimary,
    alt: 'Banco Universitario',
  },
  white: {
    src: logoWhite,
    alt: 'Banco Universitario',
  },
  icon: {
    src: logoIcon,
    alt: 'Isotipo de Banco Universitario',
  },
};

export default function BrandLogo({
  variant = 'primary',
  alt,
  className = '',
}) {
  const selectedLogo = LOGO_VARIANTS[variant] ?? LOGO_VARIANTS.primary;
  const imgClassName = ['bu-brand-logo', className].filter(Boolean).join(' ');

  return (
    <img
      src={selectedLogo.src}
      alt={alt ?? selectedLogo.alt}
      className={imgClassName}
      decoding="async"
    />
  );
}