import { LanyardClient as Lanyard } from '@/components/ClientComponents';
import { StatusBadge } from '@/components/atoms/Badge/Badge';
import { Button } from '@/components/atoms/Button/Button';
import { Spotify } from '@/components/Spotify';
import TextType from '@/components/atoms/TextType/TextType';

const roles = ['Backend engineer', 'Mobile developer', 'Fullstack web developer'];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden pt-24 lg:flex-row lg:pt-0"
      aria-label="Introduction"
    >
      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-16 sm:px-16 lg:max-w-[50%] lg:py-0">
        <StatusBadge />

        <h1 className="text-5xl font-medium tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
          Hi, I&apos;m Potah
        </h1>

        <p className="mt-4 text-xl text-text-secondary sm:text-2xl">
          <span className="sr-only">{roles.join(', ')}</span>
          <span aria-hidden="true">
            <TextType
              as="span"
              text={roles}
              typingSpeed={60}
              deletingSpeed={30}
              pauseDuration={2400}
              showCursor={true}
              cursorCharacter="_"
              cursorClassName="text-text-muted"
            />
          </span>
        </p>

        <p className="mt-6 max-w-md text-base leading-relaxed text-text-secondary">
          I build backend services in Go and Laravel, mobile apps in Flutter and web apps in
          Next.js.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#projects" id="hero-cta-projects" variant="primary">
            View projects
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Button>
          <Button href="#skills" id="hero-cta-skills" variant="secondary">
            Skills
          </Button>
        </div>

        <div className="mt-12 w-full max-w-md">
          <Spotify />
        </div>
      </div>

      <div
        id="hero-lanyard"
        className="relative z-10 flex h-[440px] items-center justify-center lg:min-h-screen lg:max-w-[50%] lg:flex-1"
        aria-label="Interactive 3D lanyard card"
      >
        <Lanyard
          position={[0, 0, 20]}
          gravity={[0, -40, 0]}
          fov={20}
          frontImage="/foto/foto.webp"
          backImage="/lanyard-back.svg"
          lanyardImage="/flutter-logo.svg"
          imageFit="cover"
        />
      </div>
    </section>
  );
}
