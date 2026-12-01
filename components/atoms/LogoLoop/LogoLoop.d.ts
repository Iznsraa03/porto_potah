import type { CSSProperties, Key, NamedExoticComponent, ReactNode } from 'react';

type LogoBase = {
  title?: string;
  href?: string;
  hoverColor?: string;
  ariaLabel?: string;
};

export type LogoItem =
  | (LogoBase & { node: ReactNode })
  | (LogoBase & {
      src: string;
      alt?: string;
      srcSet?: string;
      sizes?: string;
      width?: number;
      height?: number;
    });

export type LogoLoopProps = {
  logos: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right' | 'up' | 'down';
  width?: number | string;
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  pauseOnHover?: boolean;
  fadeOut?: boolean;
  fadeOutWidth?: number;
  scaleOnHover?: boolean;
  layout?: 'line' | 'wave' | 'arc' | 'orbit';
  bend?: number;
  focus?: number;
  magnify?: number;
  tiltX?: number;
  tiltY?: number;
  step?: boolean;
  muted?: number;
  labels?: 'none' | 'inline' | 'below' | 'hover';
  draggable?: boolean;
  scrollBoost?: number;
  intro?: boolean;
  renderItem?: (item: LogoItem, key: Key) => ReactNode;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
};

export declare const LogoLoop: NamedExoticComponent<LogoLoopProps>;
export default LogoLoop;
