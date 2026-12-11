// types/img-auto-parallax.d.ts
import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type ImgAutoParallaxAttributes = DetailedHTMLProps<
  HTMLAttributes<HTMLElement>,
  HTMLElement
> & {
  src?: string;
  alt?: string;
  width?: number | string;
  height?: number | string;
  'focus-blur'?: number | string;
  'focus-blur-on'?: 'hover' | 'always' | 'none';
  smoothing?: number | string;
  idle?: 'sway' | 'orbit' | 'none';
  depth?: number | string;
};

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'img-auto-parallax': ImgAutoParallaxAttributes;
    }
  }
}
