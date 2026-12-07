import Link from 'next/link';
import SoundToggle from './SoundToggle';

export default function Shell({ children, onHome }: { children: React.ReactNode; onHome?: () => void }) {
  return (
    <>
      <header>
        <Link href="/" className="logo" onClick={onHome}>Git <b>Verdict</b></Link>
        <nav>
          <Link href="/" onClick={onHome}>New case</Link>
          <Link href="/versus">Versus</Link>
          <SoundToggle />
        </nav>
      </header>
      <main>{children}</main>
      <footer>
        GitVerdict: we judge so your PR reviewer doesn&apos;t have to.
        <a href="https://github.com/AHILL-0121" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://sa-portfolio-psi.vercel.app/" target="_blank" rel="noopener noreferrer">Portfolio</a>
      </footer>
    </>
  );
}
