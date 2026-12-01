'use client';

import useSWR from 'swr';
import { FaSpotify } from 'react-icons/fa';
import { LiveDot } from '@/components/atoms/Badge/Badge';

interface SpotifyNowPlayingData {
  isPlaying: boolean;
  title?: string;
  artist?: string;
  album?: string;
  albumImageUrl?: string;
  songUrl?: string;
}

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export function Spotify() {
  const { data } = useSWR<SpotifyNowPlayingData>('/api/spotify', fetcher, {
    refreshInterval: 30000,
    fallbackData: { isPlaying: false },
  });

  const isPlaying = Boolean(data?.isPlaying);
  const { title, artist, albumImageUrl, songUrl } = data ?? {};

  return (
    <div className="flex items-center gap-4 rounded-xl border border-hairline bg-surface p-3">
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface-raised">
        {isPlaying && albumImageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={albumImageUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <FaSpotify aria-hidden="true" className="h-5 w-5 text-text-muted" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-2 text-xs text-text-muted">
          <LiveDot active={isPlaying} />
          {isPlaying ? 'Listening on Spotify' : 'Not listening right now'}
        </p>
        {isPlaying ? (
          <>
            <a
              href={songUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block truncate text-sm font-medium text-text-primary transition-colors duration-150 hover:text-accent"
              title={`${title} – ${artist}`}
            >
              {title}
            </a>
            <p className="truncate text-sm text-text-secondary">{artist}</p>
          </>
        ) : (
          <p className="mt-1 text-sm text-text-secondary">Spotify</p>
        )}
      </div>
    </div>
  );
}
