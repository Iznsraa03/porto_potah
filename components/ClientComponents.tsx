'use client';

/**
 * ClientComponents.tsx
 * This wrapper file lives in a Client Component boundary so that
 * `next/dynamic` with `ssr: false` is allowed here (per Next.js 16 docs).
 * Server Components in page.tsx import from here instead of using dynamic() directly.
 */

import dynamic from 'next/dynamic';

export const LanyardClient = dynamic(
  () => import('@/components/organisms/Lanyard/Lanyard'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[500px] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-800 border-t-zinc-400" />
      </div>
    ),
  }
);

export const GradientASCIIClient = dynamic(
  () => import('@/components/organisms/GradientASCII/GradientASCII'),
  { ssr: false }
);

export const BubbleMenuClient = dynamic(
  () => import('@/components/organisms/BubbleMenu/BubbleMenu'),
  { ssr: false }
);
