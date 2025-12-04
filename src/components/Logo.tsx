import heralLogo from 'figma:asset/4b8bc64edb4dcd636dfb03d1447584e83602bcb5.png';

interface LogoProps {
  className?: string;
}

export function Logo({ className = "h-12" }: LogoProps) {
  return (
    <img
      src={heralLogo}
      alt="HERAL Multiservicios"
      className={className}
      style={{ objectFit: 'contain', cursor: 'pointer', transform: 'scale(1.5)' }}
    />
  );
}