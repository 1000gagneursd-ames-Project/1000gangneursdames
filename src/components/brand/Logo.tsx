import logo from '../../assets/brand/logo.png'

type LogoProps = {
  className?: string
}

/** Official logo (green lettering, gold flame), transparent background. */
export function Logo({ className = 'h-14 w-auto lg:h-[72px]' }: LogoProps) {
  return <img src={logo} alt="1 000 Gagneurs d’Âmes" width={186} height={160} className={className} />
}
