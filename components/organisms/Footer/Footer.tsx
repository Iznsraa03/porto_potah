import { Logo } from '@/components/atoms/Logo/Logo';

export function Footer() {
  return (
    <footer id="footer" className="border-t border-hairline px-6 py-10 sm:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Logo />
        <p className="text-sm text-text-muted">Built with Next.js, React Three Fiber and Tailwind CSS</p>
        <p className="font-mono text-sm tabular-nums text-text-muted">© {new Date().getFullYear()} Potah</p>
      </div>
    </footer>
  );
}
