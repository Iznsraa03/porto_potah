import { LanyardClient as Lanyard, GradientASCIIClient as GradientASCII } from '@/components/ClientComponents';
import { StatusBadge } from '@/components/atoms/Badge/Badge';
import { Button } from '@/components/atoms/Button/Button';
import { Spotify } from '@/components/Spotify';
import SplitFlapText from '@/components/atoms/SplitFlapText/SplitFlapText';

const roles = ['SOFTWARE ENGINEER', 'BACKEND ENGINEER', 'MOBILE DEVELOPER', 'WEB DEVELOPER'];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col overflow-hidden pt-24 lg:flex-row lg:pt-0"
      aria-label="Introduction"
    >
      {/* Background scene: a field of code glyphs lit from below, behind the lanyard.
          Masked away from the text column so copy keeps its contrast. */}
      <div
        aria-hidden="true"
        className="hero-scene pointer-events-none absolute inset-0 z-0"
      >
        <GradientASCII
          shape="rise"
          colors={['#1e3a8a', '#2563eb', '#60a5fa', '#dbeafe']}
          characters=" .:-=+<>/{}#"
          cellSize={16}
          density={0.7}
          glyphOpacity={0.8}
          gradientOpacity={0.3}
          glow={0}
          flicker={0.15}
          softness={0.6}
          scale={1.45}
          flow={0.4}
          speed={0.5}
          grain={0.04}
          clickEffect="none"
          scrambleRadius={0.08}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 py-16 sm:px-16 lg:max-w-[50%] lg:py-0">
        <StatusBadge />

        <h1 className="text-text-primary">
          <span className="sr-only">Potah</span>
          <SplitFlapText
            aria-hidden="true"
            text="POTAH"
            padTo={5}
            charset="alpha"
            flipsPerChar={6}
            flipDuration={0.1}
            stagger={0.08}
            tileStyle="board"
            tileColor="#18181b"
            textColor="#fafafa"
            tileRadius={10}
            gap={6}
            depth={0.5}
            glare={0}
            fontSize="clamp(52px, 8vw, 96px)"
          />
        </h1>

        <p className="mt-6 text-text-secondary">
          <span className="sr-only">Software engineer: backend, mobile and web</span>
          <SplitFlapText
            aria-hidden="true"
            words={roles}
            padTo={17}
            tileStyle="minimal"
            textColor="currentColor"
            charset="alpha"
            flipsPerChar={4}
            flipDuration={0.1}
            stagger={0.03}
            cycleDelay={3600}
            gap={1}
            fontSize="clamp(16px, 2vw, 22px)"
          />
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
